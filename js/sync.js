// Synchronizacja treningów z prywatnym repozytorium na GitHubie (aisolutionspolska/trening-dane).
// Każdy trening to plik sesje/<id>.json. Zegarek zapisuje tam to samo, więc oba widzą wszystko.
// Usunięcie = plik z { id, deleted: true, updatedAt }. Wygrywa nowszy updatedAt.
import { raw } from './db.js';
import { mealSum, mealPer100 } from './logic.js';

const API = (() => { try { return localStorage.getItem('syncApi'); } catch (e) { return null; } })()
  || 'https://api.github.com/repos/aisolutionspolska/trening-dane/contents/sesje';
// Dieta i waga idą do sąsiedniego folderu dni/ (tylko wysyłka: źródłem jest telefon).
const API_DAYS = API.replace(/\/sesje$/, '/dni');
// Moje posiłki w obie strony: posilki/<id>.json. Trener z Telegrama dopisuje tam propozycje AI
// i w polu log zjedzone posiłki (data, godzina, pora), które aplikacja zamienia na wpisy w dniu.
const API_MEALS = API.replace(/\/sesje$/, '/posilki');
let token = null;
let running = null;
let again = false;
let timer = null;
let retryLeft = 2;
let onChange = () => { };
export const status = { ok: null, at: null, err: null };

export async function initSync(cb) {
  onChange = cb;
  token = (await raw.get('kv', 'sync.token')) || null;
}
export const hasToken = () => !!token;
export async function setToken(t) {
  token = (t || '').trim() || null;
  await raw.put('kv', token, 'sync.token');
  await raw.put('kv', {}, 'sync.shas');
  if (token) {
    // pierwszy raz: wszystkie lokalne treningi idą do repozytorium
    const dirty = (await raw.get('kv', 'sync.dirty')) || {};
    for (const s of await raw.all('sessions')) dirty[s.id] = true;
    await raw.put('kv', dirty, 'sync.dirty');
    const dd = {};
    for (const f of await raw.all('food')) if (f.date) dd[f.date] = true;
    for (const k of await raw.keys('days')) if (typeof k === 'string') dd[k] = true;
    await raw.put('kv', dd, 'sync.days');
    const md = (await raw.get('kv', 'sync.mdirty')) || {};
    for (const m of await raw.all('meals')) md[m.id] = true;
    await raw.put('kv', md, 'sync.mdirty');
    await raw.put('kv', {}, 'sync.mshas');
  }
}

// Wołane przez db.js przy zmianie jedzenia albo dnia (waga, suplementy).
export async function markDay(date) {
  const dd = (await raw.get('kv', 'sync.days')) || {};
  dd[date] = true;
  await raw.put('kv', dd, 'sync.days');
  clearTimeout(timer); timer = setTimeout(() => syncNow(), 1500);
}

// Wołane przez db.js przy każdej zmianie w 'meals'.
export async function markMeal(id, deleted) {
  const dirty = (await raw.get('kv', 'sync.mdirty')) || {};
  dirty[id] = deleted ? { deleted: true, updatedAt: Date.now() } : true;
  await raw.put('kv', dirty, 'sync.mdirty');
  clearTimeout(timer); timer = setTimeout(() => syncNow(), 1500);
}

// Wołane przez db.js przy każdej zmianie w 'sessions'.
export async function markDirty(id, deleted) {
  const dirty = (await raw.get('kv', 'sync.dirty')) || {};
  dirty[id] = deleted ? { deleted: true, updatedAt: Date.now() } : true;
  await raw.put('kv', dirty, 'sync.dirty');
  clearTimeout(timer); timer = setTimeout(() => syncNow(), 1500);
}

function headers(extra = {}) {
  return { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...extra };
}
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const fromB64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, '')), c => c.charCodeAt(0)));

export function syncNow() {
  if (!token) return Promise.resolve(false);
  if (running) { again = true; return running; }
  running = run().finally(() => { running = null; if (again) { again = false; syncNow(); } });
  return running;
}

async function pushDays() {
  const dd = (await raw.get('kv', 'sync.days')) || {};
  const dates = Object.keys(dd);
  if (!dates.length) return;
  const lr = await fetch(API_DAYS, { headers: headers(), cache: 'no-store' });
  const list = lr.status === 404 ? [] : await lr.json();
  const sha = Object.fromEntries((Array.isArray(list) ? list : []).map(f => [f.name, f.sha]));
  const food = await raw.all('food');
  for (const date of dates) {
    const day = (await raw.get('days', date)) || {};
    const body = { date, ...day, food: food.filter(f => f.date === date), updatedAt: Date.now() };
    const name = `${date}.json`;
    const pr = await fetch(`${API_DAYS}/${name}`, {
      method: 'PUT', headers: headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ message: `Dzień ${date} (telefon)`, content: b64(JSON.stringify(body, null, 1)), ...(sha[name] ? { sha: sha[name] } : {}) }),
    });
    if (pr.ok) delete dd[date];
    else if (pr.status !== 409 && pr.status !== 422) throw new Error('Wysyłanie dnia: ' + pr.status);
  }
  await raw.put('kv', dd, 'sync.days');
}

// Wpis w dniu zrobiony z posiłku (z Moich posiłków albo z Telegrama).
export function entryFromMeal(m, extra) {
  return { name: m.name, grams: Math.round(mealSum(m.items).grams), per100: mealPer100(m.items), items: JSON.parse(JSON.stringify(m.items || [])), mealRef: m.id, ...extra };
}
async function markDays(dates) {
  if (!dates.length) return;
  const dd = (await raw.get('kv', 'sync.days')) || {};
  for (const d of dates) dd[d] = true;
  await raw.put('kv', dd, 'sync.days');
}

async function syncMeals() {
  let changed = false;
  const shas = (await raw.get('kv', 'sync.mshas')) || {};
  const done = (await raw.get('kv', 'sync.logDone')) || {};
  const r = await fetch(API_MEALS, { headers: headers(), cache: 'no-store' });
  const list = r.status === 404 ? [] : await r.json();
  if (!Array.isArray(list)) throw new Error('GitHub (posiłki): ' + (list.message || r.status));
  const touched = [];
  for (const f of list) {
    if (!f.name.endsWith('.json') || shas[f.name] === f.sha) continue;
    const fr = await fetch(`${API_MEALS}/${encodeURIComponent(f.name)}`, { headers: headers(), cache: 'no-store' });
    if (!fr.ok) continue;
    let rec; try { rec = JSON.parse(fromB64((await fr.json()).content)); } catch (e) { shas[f.name] = f.sha; continue; }
    if (!rec.id) rec.id = f.name.replace(/\.json$/, '');
    const local = await raw.get('meals', rec.id);
    const newer = !local || (local.updatedAt || 0) < (rec.updatedAt || 0);
    if (rec.deleted) { if (local && newer) { await raw.del('meals', rec.id); changed = true; } }
    else {
      if (newer) {
        const m = { ...rec }; delete m.deleted;
        await raw.put('meals', m); changed = true;
        // wpisy dodane automatycznie z Telegrama idą za poprawkami posiłku
        for (const e of await raw.all('food')) if (e.mealRef === m.id && e.auto) {
          await raw.put('food', { ...e, ...entryFromMeal(m, {}) }); touched.push(e.date);
        }
      }
      const meal = newer ? rec : local;
      for (const l of rec.log || []) {
        const key = `${rec.id}|${l.date}|${l.time || ''}|${l.meal || ''}`;
        if (done[key] || !l.date) continue;
        const e = entryFromMeal(meal, { id: 'log-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date: l.date, meal: l.meal || 'przekaski', time: l.time || null, auto: true, t: Date.now() });
        await raw.put('food', e); touched.push(l.date); done[key] = true; changed = true;
      }
    }
    shas[f.name] = f.sha;
  }
  await markDays([...new Set(touched)]);
  await raw.put('kv', done, 'sync.logDone');
  // lokalne zmiany
  const dirty = (await raw.get('kv', 'sync.mdirty')) || {};
  for (const id of Object.keys(dirty)) {
    const name = `${id}.json`;
    const local = await raw.get('meals', id);
    const body = local ? local : dirty[id] === true ? null : { id, deleted: true, updatedAt: dirty[id].updatedAt };
    if (!body) { delete dirty[id]; continue; }
    if (!shas[name]) { const h = await fetch(`${API_MEALS}/${encodeURIComponent(name)}`, { headers: headers(), cache: 'no-store' }); if (h.ok) shas[name] = (await h.json()).sha; }
    const pr = await fetch(`${API_MEALS}/${encodeURIComponent(name)}`, {
      method: 'PUT', headers: headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ message: `${body.deleted ? 'Usunięty posiłek' : 'Posiłek'} ${body.name || id} (telefon)`, content: b64(JSON.stringify(body, null, 1)), ...(shas[name] ? { sha: shas[name] } : {}) }),
    });
    if (pr.ok) { shas[name] = (await pr.json()).content.sha; delete dirty[id]; }
    else if (pr.status === 409 || pr.status === 422) { delete shas[name]; again = retryLeft-- > 0; }
    else throw new Error('Wysyłanie posiłku: ' + pr.status);
  }
  await raw.put('kv', dirty, 'sync.mdirty');
  await raw.put('kv', shas, 'sync.mshas');
  return changed;
}

async function run() {
  let changed = false;
  try {
    const shas = (await raw.get('kv', 'sync.shas')) || {};
    // 1. lista plików
    const r = await fetch(API, { headers: headers(), cache: 'no-store' });
    if (r.status === 401 || r.status === 403) throw new Error('Klucz nie działa albo wygasł.');
    const list = r.status === 404 ? [] : await r.json();
    if (!Array.isArray(list)) throw new Error('GitHub: ' + (list.message || r.status));
    // 2. pobierz nowe i zmienione
    for (const f of list) {
      if (!f.name.endsWith('.json') || shas[f.name] === f.sha) continue;
      const fr = await fetch(`${API}/${encodeURIComponent(f.name)}`, { headers: headers(), cache: 'no-store' });
      if (!fr.ok) continue;
      const rec = JSON.parse(fromB64((await fr.json()).content));
      const local = await raw.get('sessions', rec.id);
      const lu = local?.updatedAt || local?.endedAt || 0;
      const ru = rec.updatedAt || rec.endedAt || 0;
      if (rec.deleted) { if (local && lu <= ru) { await raw.del('sessions', rec.id); changed = true; } }
      else if (!local || lu < ru) { delete rec.deleted; await raw.put('sessions', rec); changed = true; }
      shas[f.name] = f.sha;
    }
    // 3. wyślij lokalne zmiany
    const dirty = (await raw.get('kv', 'sync.dirty')) || {};
    for (const id of Object.keys(dirty)) {
      const name = `${id}.json`;
      const local = await raw.get('sessions', id);
      const body = local ? { ...local, updatedAt: local.updatedAt || local.endedAt || Date.now() }
        : dirty[id] === true ? null : { id, deleted: true, updatedAt: dirty[id].updatedAt };
      if (!body) { delete dirty[id]; continue; }
      const pr = await fetch(`${API}/${encodeURIComponent(name)}`, {
        method: 'PUT', headers: headers({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ message: `${body.deleted ? 'Usunięty' : 'Trening'} ${body.date || id} (telefon)`, content: b64(JSON.stringify(body, null, 1)), ...(shas[name] ? { sha: shas[name] } : {}) }),
      });
      if (pr.ok) { shas[name] = (await pr.json()).content.sha; delete dirty[id]; }
      else if ((pr.status === 409 || pr.status === 422) && retryLeft > 0) { retryLeft--; delete shas[name]; again = true; }
      else throw new Error('Wysyłanie: ' + pr.status);
    }
    await raw.put('kv', dirty, 'sync.dirty');
    await raw.put('kv', shas, 'sync.shas');
    if (await syncMeals()) changed = true;
    await pushDays();
    if (!again) retryLeft = 2;
    Object.assign(status, { ok: true, at: Date.now(), err: null });
  } catch (e) {
    Object.assign(status, { ok: false, at: Date.now(), err: e.message || String(e) });
  }
  onChange(changed);
  return changed;
}
