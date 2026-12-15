// Plan: tygodnie 1–3 mikrocykl (mikrocykl.md), od tygodnia 4 plan v3.1 (plan_v3.md). Zero przysiadów i martwych ciągów – nigdzie.
// unit: 'kg' = ciężar × powtórzenia, 'bw' = masa ciała × powtórzenia, 's' = sekundy (na stronę)
// repsLabel nadpisuje podpis powtórzeń (np. metry przy carry).

export const EX = {
  // moc
  skok_dal:      { name: 'Skok w dal z miejsca', p: 'moc', unit: 'bw', cue: 'Lądowanie z zatrzymaniem 2 s. Od 2. tygodnia z gumą na biodrach.' },
  skoki_boczne:  { name: 'Skoki boczne jednonóż', p: 'moc', unit: 'bw', cue: 'Nisko, płasko, stabilne lądowanie. Powtórzenia na stronę.' },
  lyzwiarz:      { name: 'Skoki łyżwiarza', p: 'moc', unit: 'bw', cue: 'W bok, lądowanie z zatrzymaniem · na stronę.' },
  pompki_eksp:   { name: 'Pompki eksplozywne', p: 'moc', unit: 'bw', cue: 'Dłonie na poręczach do pompek, odpychasz się tak, żeby dłonie oderwały się od poręczy.' },
  pogo:          { name: 'Pogo', p: 'moc', unit: 'bw', cue: 'Niskie, szybkie odbicia ze sztywnych kostek. Pięty nie dotykają podłogi.' },
  sprint_guma:   { name: 'Sprint z gumą w przód', p: 'moc', unit: 'bw', cue: 'Guma na biodrach. 3–4 mocne kroki pod kątem 45°, powrót tyłem pod kontrolą. Powtórzenie = 1 wyjście.' },
  marsz_bok:     { name: 'Marsz z gumą bokiem i po skosie', p: 'moc', unit: 'bw', cue: 'Kroki dostawne przeciw gumie, nisko. Powtórzenie = 1 przejście na stronę.' },
  skok_jn:       { name: 'Skoki jednonóż w przód', p: 'moc', unit: 'bw', cue: 'Lądowanie z zatrzymaniem 2 s · na nogę.' },
  rzut_pilka:    { name: 'Rzuty piłką lekarską z rotacją', p: 'moc', unit: 'bw', cue: 'Biodra prowadzą ruch. Na stronę.' },
  // kolano
  wykrok_prz:    { name: 'Wykrok w przód z hantlami', p: 'kolano', unit: 'kg', inc: 2, start: 12, cue: 'Krok w przód, tylne kolano prawie do podłogi, wracasz odepchnięciem z pięty · kg na hantel.' },
  wykrok_miejsce:{ name: 'Wykrok w miejscu z hantlami', p: 'kolano', unit: 'kg', inc: 2, start: 12, cue: 'Stopy stoją w miejscu, opuszczasz tylne kolano · na nogę · kg na hantel.' },
  wykrok_wst:    { name: 'Wykrok wsteczny z hantlami', p: 'kolano', unit: 'kg', inc: 2, start: 22, cue: 'Seria 1 szczytowa: 5 powt. na RPE 8–9. Reszta po 6 · kg na hantel · na nogę.' },
  wykroki_chodz: { name: 'Wykroki chodzone z hantlami', p: 'kolano', unit: 'kg', inc: 2, start: 20, cue: 'Kg na hantel · powtórzenia na nogę · RPE 8.' },
  wykrok_def:    { name: 'Wykrok wsteczny z deficytem', p: 'kolano', unit: 'kg', inc: 2, start: 12, cue: 'Przednia stopa na talerzu · więcej czwórek.' },
  wykrok_bok:    { name: 'Wykrok boczny z hantlem', p: 'kolano', unit: 'kg', inc: 2, start: 16, cue: 'Hantel przy klatce · na stronę.' },
  stepup:        { name: 'Step-up na wysoką ławkę', p: 'kolano', unit: 'kg', inc: 2, start: 16, cue: 'Kolano powyżej biodra, bez odbijania się dolną nogą · na nogę · kg na hantel.' },
  reverse_nordic:{ name: 'Reverse Nordic', p: 'kolano', unit: 'bw', cue: 'Biodra wyprostowane, odchylasz się z kolan.' },
  // biodro
  mostek_hantel: { name: 'Mostek biodrowy obunóż z hantlem', p: 'biodro', unit: 'kg', inc: 2, start: 24, cue: 'Plecy na podłodze, hantel na biodrach (podłóż ręcznik), 1 s spięcia u góry. Seria 1 szczytowa: 8 powt. na RPE 8–9, reszta po 10.' },
  mostek_jn:     { name: 'Mostek biodrowy jednonóż z hantlem', p: 'biodro', unit: 'kg', inc: 2, start: 16, cue: 'Plecy na podłodze, hantel na biodrze nogi pracującej · na nogę · RPE 8.' },
  hip_thrust:    { name: 'Hip thrust ze sztangą', p: 'biodro', unit: 'kg', inc: 5, start: 60, cue: 'Żebra w dół, bez przeprostu na górze.' },
  hip_thrust_jn: { name: 'Hip thrust jednonóż', p: 'biodro', unit: 'kg', inc: 2, start: 0, cue: 'Hantel na biodrze · na nogę.' },
  mostek_pieta:  { name: 'Mostek z piętą na ławce', p: 'biodro', unit: 'bw', cue: 'Jednonóż · na nogę.' },
  nordic:        { name: 'Nordic hamstring curl', p: 'biodro', unit: 'bw', cue: 'Pięty pod obciążoną sztangą · 3–5 s w dół.' },
  slizgi:        { name: 'Uginanie nóg na ślizgach', p: 'biodro', unit: 'bw', cue: 'Biodra w górze przez całą serię.' },
  copenhagen:    { name: 'Copenhagen na ławce', p: 'biodro', unit: 's', cue: 'Sekundy na stronę · poziom 1 → 2 → 3.' },
  copenhagen_dyn:{ name: 'Copenhagen dynamiczny', p: 'biodro', unit: 'bw', cue: 'Leżysz bokiem, górna noga na ławce. Unosisz biodra i dolną nogę do ławki. Najpierw kolano na ławce, potem stopa · na stronę.' },
  zgiecie_biodra:{ name: 'Zgięcie biodra z gumą', p: 'biodro', unit: 'bw', cue: 'Zamach jak do strzału · na nogę.' },
  // pchanie
  bench:         { name: 'Wyciskanie leżąc', p: 'pchanie_poz', unit: 'kg', inc: 2.5, start: 80, main: true, cue: 'Seria 1 szczytowa: 3–5 powt. na RPE 8–9 (ok. 90–95 kg). Reszta po 5 na ok. 90% tego ciężaru. Zabezpieczenia ustawione.' },
  bench_waski:   { name: 'Wyciskanie leżąc wąsko z pauzą', p: 'pchanie_poz', unit: 'kg', inc: 2.5, start: 72.5, cue: 'Chwyt na szerokość barków, 1 s pauzy na klatce · RPE 8.' },
  incline_db:    { name: 'Wyciskanie hantli na skosie', p: 'pchanie_poz', unit: 'kg', inc: 2, start: 28, cue: 'Skos 15–30° · kg na hantel.' },
  dips:          { name: 'Dipy', p: 'pchanie_poz', unit: 'bw', cue: 'Kontrola w dole, bez bólu barku.' },
  dips_w:        { name: 'Dipy z obciążeniem', p: 'pchanie_poz', unit: 'kg', inc: 2.5, start: 5, cue: 'Kg = obciążenie dodatkowe · RPE 8.' },
  pompki_plus:   { name: 'Pompki z „plus” na poręczach', p: 'pchanie_poz', unit: 'bw', cue: 'Na górze dopchnij łopatki.' },
  ohp_seated:    { name: 'Wyciskanie hantli siedząc', p: 'pchanie_pion', unit: 'kg', inc: 2, start: 20, cue: 'Sprawdź prześwit pod sufitem · kg na hantel.' },
  zpress:        { name: 'Z-press na podłodze', p: 'pchanie_pion', unit: 'kg', inc: 2, start: 16, cue: 'Siad prosty, tułów sztywny.' },
  db_press_1:    { name: 'Wyciskanie hantla jednorącz siedząc', p: 'pchanie_pion', unit: 'kg', inc: 2, start: 20, cue: 'Na rękę.' },
  lateral:       { name: 'Wznosy bokiem', p: 'barki', unit: 'kg', inc: 1, start: 10, cue: 'Bez bujania. Ostatnia seria do upadku.' },
  face_pull:     { name: 'Face pull z gumą', p: 'barki', unit: 'bw', cue: 'Łokcie wysoko, ściągnij łopatki.' },
  band_apart:    { name: 'Band pull-apart', p: 'barki', unit: 'bw', cue: 'Proste ręce, łopatki razem.' },
  iso_bark:      { name: 'Izometria barkiem w ramę stojaka', p: 'kontakt', unit: 's', cue: 'Pozycja zastawiania, 6 s na maksa, wybuchowo · na stronę.' },
  // ciągnięcie
  pullup_w:      { name: 'Podciąganie z obciążeniem', p: 'ciag_pion', unit: 'kg', inc: 2.5, start: 5, main: true, cue: 'Kg = obciążenie dodatkowe. Seria 1 szczytowa: 3–5 powt. na RPE 8–9, reszta po 5.' },
  pullup_chin:   { name: 'Podciąganie podchwytem', p: 'ciag_pion', unit: 'bw', cue: 'Pełny zwis na dole. Gdy 3 × 10, dokładasz obciążenie.' },
  pullup:        { name: 'Podciąganie', p: 'ciag_pion', unit: 'bw', cue: 'Pełny zwis na dole.' },
  row_incl:      { name: 'Wiosłowanie hantlem o ławkę', p: 'ciag_poz', unit: 'kg', inc: 2, start: 22, cue: 'Kolano i dłoń na ławce, plecy płasko · na rękę · RPE 8.' },
  row_poziom:    { name: 'Wiosłowanie w poziomie', p: 'ciag_poz', unit: 'kg', inc: 2.5, start: null, cue: 'Ciężar dobierz na rozgrzewce na RPE 8.' },
  aus_row:       { name: 'Wiosłowanie australijskie', p: 'ciag_poz', unit: 'bw', cue: 'Sztanga w stojakach, ciało w linii.' },
  cable_row:     { name: 'Wyciąg jednorącz poziomo', p: 'ciag_poz', unit: 'kg', inc: 1, start: 15, cue: 'Lekko, z zatrzymaniem · na rękę.' },
  renegade:      { name: 'Wiosłowanie w podporze (renegade)', p: 'ciag_poz', unit: 'kg', inc: 2, start: 12, cue: 'Biodra nie rotują · na rękę.' },
  // ramiona
  curl_ez:       { name: 'Uginanie sztangą łamaną', p: 'ramiona', unit: 'kg', inc: 2.5, start: 30, cue: 'Superseria z francuskim. Ostatnia seria do upadku.' },
  curl_hammer:   { name: 'Uginanie młotkowe', p: 'ramiona', unit: 'kg', inc: 1, start: 14, cue: 'Superseria z liną · kg na hantel.' },
  skull_ez:      { name: 'Francuskie wyciskanie sztangą łamaną', p: 'ramiona', unit: 'kg', inc: 2.5, start: 27.5, cue: 'Superseria z uginaniem.' },
  lina_tri:      { name: 'Lina na wyciągu', p: 'ramiona', unit: 'kg', inc: 1, start: 15, cue: 'Lekko, pełny wyprost.' },
  // carry / core
  suitcase:      { name: 'Suitcase carry', p: 'carry', unit: 'kg', inc: 2, start: 28, repsLabel: 'm', cue: 'Hantel w jednej ręce · metry na stronę.' },
  farmer:        { name: 'Farmer carry', p: 'carry', unit: 'kg', inc: 2, start: 32, repsLabel: 'm', cue: 'Kg na hantel · metry.' },
  carry_klatka:  { name: 'Carry z hantlem przy klatce', p: 'carry', unit: 'kg', inc: 2, start: 26, repsLabel: 'm', cue: 'Metry.' },
  unoszenie_kolan:{ name: 'Unoszenie kolan na poręczach', p: 'core', unit: 'bw', cue: 'Kolana zgięte, miednica podwinięta na górze.' },
  deadbug:       { name: 'Dead bug z gumą', p: 'core', unit: 'bw', cue: 'Lędźwia przyklejone do podłogi · na stronę.' },
  pallof:        { name: 'Pallof press z gumą', p: 'core', unit: 'bw', cue: 'Na stronę, 2 s wytrzymania.' },
  chop:          { name: 'Chop i lift gumą w wykroku', p: 'core', unit: 'bw', cue: 'Miednica nieruchoma · na stronę.' },
  pallof_ciezki: { name: 'Pallof ciężki w szerokim wykroku', p: 'core', unit: 's', cue: 'Najgrubsza guma, wytrzymanie · sekundy na stronę.' },
  pallof_punch:  { name: 'Eksplozywny Pallof w wykroku', p: 'core', unit: 'bw', cue: 'Wybicie rąk na maksa, 1 s zatrzymania · na stronę.' },
  pivot_rip:     { name: 'Obrót z szarpnięciem gumy', p: 'core', unit: 'bw', cue: 'Obrót na nodze, wybuchowe przełożenie, zatrzymanie nisko jak do strzału, powrót wolno · na stronę.' },
  side_plank:    { name: 'Deska boczna', p: 'core', unit: 's', cue: 'Sekundy na stronę.' },
  // łydki
  wspiecia_jn:   { name: 'Wspięcia jednonóż z hantlem', p: 'lydki', unit: 'kg', inc: 2, start: 16, cue: 'Na nogę, pauza na górze.' },
  wspiecia_siedz:{ name: 'Wspięcia siedząc', p: 'lydki', unit: 'kg', inc: 2, start: 24, cue: 'Hantel na kolanach.' },
};

const I = (ex, sets, reps, rest, extra = {}) => ({ ex, sets, reps, rest, ...extra });

// Rozgrzewka i rozciąganie: pozycje z opisem „jak” (t = sekundy do minutnika).
// Roller tylko plecy, szyja, stopy. Reszta pistoletem. Zero przysiadów.
export const DRILLS = {
  rower5:     { name: 'Rower, lekko', dose: '5 min', t: 300, how: 'Spokojne tempo, aż zrobi się ciepło i lekko się spocisz. Możesz swobodnie mówić.' },
  rower_stop: { name: 'Rower, stopniowo coraz mocniej', dose: '6–8 min', t: 420, how: 'Zaczynasz bardzo lekko, co 2 minuty trochę mocniej. Na koniec 2–3 przyspieszenia po 10 s.' },
  rower_luz:  { name: 'Rower, bardzo lekko', dose: '5 min', t: 300, how: 'Wyciszenie po interwałach. Tętno ma spaść, oddech się uspokoić.' },
  pist_dol:   { name: 'Pistolet: pośladki, uda, łydki', dose: '30 s na partię', t: 30, how: 'Pośladek, przód uda, tył uda, przywodziciele, łydka. Prowadzisz pistolet powoli wzdłuż mięśnia, omijasz kości i kolano.' },
  pist_gora:  { name: 'Pistolet: klatka, najszersze, tył barku', dose: '30 s na partię', t: 30, how: 'Klatka przy barku, bok pleców pod pachą, tył barku. Powoli wzdłuż mięśnia, bez wbijania w kość.' },
  roller_pl:  { name: 'Roller: odcinek piersiowy', dose: '1 min', t: 60, how: 'Roller w poprzek pod łopatkami, ręce za głową, biodra na podłodze. Odchylasz się nad rollerem i przesuwasz go po kawałku. Nie schodź na lędźwia.' },
  kostka:     { name: 'Kolano do ściany', dose: '10 na nogę', how: 'Stopa ok. 10 cm od ściany, pięta cały czas na podłodze. Pchasz kolano do ściany nad palcami i wracasz. Gdy łatwo dotykasz, odsuń stopę.' },
  wgs:        { name: 'World’s greatest stretch', dose: '5 na stronę', how: 'Duży wykrok. Dłoń po stronie tylnej nogi na podłodze, łokieć drugiej ręki do kostki przedniej nogi od środka. Potem ta ręka w górę z obrotem tułowia, wzrok za dłonią.' },
  wymachy:    { name: 'Wymachy nóg przód-tył i bok-bok', dose: '10 na nogę w każdą stronę', how: 'Trzymasz się stojaka. Noga luźno jak wahadło, zakres rośnie z każdym wymachem. Tułów stoi prosto.' },
  mostek:     { name: 'Mostek biodrowy', dose: '12', how: 'Leżysz na plecach, stopy blisko pośladków. Wypychasz biodra w górę, ściskasz pośladki 2 s na górze. Żebra w dół, bez wyginania lędźwi.' },
  wykrok_bw:  { name: 'Wykroki w przód bez ciężaru', dose: '6 na nogę', how: 'Krok w przód, tylne kolano prawie do podłogi, tułów prosto. Płytko na początku, z każdym powtórzeniem trochę niżej.' },
  pist_czw:   { name: 'Pistolet: przód uda', dose: '1 min na nogę', t: 60, how: 'Przód i bok uda, od kolana do biodra. Powoli, najdłużej tam, gdzie najbardziej spięte. Omijasz kolano.' },
  udo_przod:  { name: 'Przód uda leżąc na boku', dose: '2 × 40 s na nogę', t: 40, how: 'Leżysz na boku, dolna noga zgięta przed sobą. Łapiesz stopę górnej nogi i przyciągasz piętę do pośladka. Kolano lekko za linią biodra, napnij pośladek. Ma ciągnąć, nie boleć.' },
  boczny_bw:  { name: 'Wykrok boczny bez ciężaru', dose: '6 na stronę', how: 'Szeroki krok w bok, biodra w tył, druga noga prosta. Czujesz rozciąganie przywodziciela.' },
  deadbug_r:  { name: 'Dead bug', dose: '6 na stronę', how: 'Leżysz, ręce w górę, kolana nad biodrami. Lędźwia dociśnięte do podłogi. Prostujesz przeciwną rękę i nogę z długim wydechem.' },
  passthru:   { name: 'Przenoszenie gumy za głowę', dose: '10', how: 'Szeroki chwyt gumy, proste ręce. Przenosisz gumę nad głową do tyłu i z powrotem. Przy niskim suficie rób to na klęcząco.' },
  pullapart:  { name: 'Band pull-apart', dose: '15', how: 'Guma przed klatką, proste ręce. Rozciągasz ją do klatki, ściągając łopatki. Bez unoszenia barków.' },
  pompki_lop: { name: 'Pompki łopatkowe', dose: '10', how: 'Podpór na prostych rękach. Bez zginania łokci opuszczasz klatkę między łopatki, potem wypychasz podłogę i rozsuwasz łopatki.' },
  zwis_lop:   { name: 'Podciąganie łopatkowe', dose: '8', how: 'Zwis na drążku. Bez zginania łokci ściągasz łopatki w dół i ciało unosi się o kilka centymetrów.' },
  ksiazka:    { name: 'Otwieranie książki', dose: '8 na stronę', how: 'Leżysz na boku, kolana zgięte przed sobą. Górną rękę prowadzisz łukiem na drugą stronę, wzrok za dłonią, kolana zostają na podłodze.' },
  zginacz:    { name: 'Zginacz biodra w półklęku', dose: '2 × 40 s na stronę', t: 40, how: 'Kolano na czymś miękkim. Napnij pośladek tylnej nogi, podwiń miednicę i lekko przesuń biodra do przodu. Bez wyginania lędźwi.' },
  dwojki:     { name: 'Tył uda z gumą, leżąc', dose: '2 × 40 s na nogę', t: 40, how: 'Leżysz na plecach, guma na stopie, prosta noga w górę. Druga noga płasko na podłodze. Ciągniesz do lekkiego napięcia, nie do bólu.' },
  zaba:       { name: 'Przywodziciele: żaba', dose: '2 × 40 s', t: 40, how: 'Na czworakach, kolana szeroko, stopy na zewnątrz. Powoli cofasz biodra do tyłu, plecy proste.' },
  czworka:    { name: 'Pośladek: „4” leżąc', dose: '40 s na stronę', t: 40, how: 'Leżysz na plecach, kostka na kolanie drugiej nogi. Przyciągasz dolne udo do klatki.' },
  lydka:      { name: 'Łydka przy ścianie', dose: '30 s prosta + 30 s zgięta noga', t: 30, how: 'Dłonie na ścianie, noga w tył, pięta na podłodze. Najpierw kolano proste, potem lekko zgięte (rozciąga niższą część łydki).' },
  klatka:     { name: 'Klatka w ramie stojaka', dose: '2 × 40 s na stronę', t: 40, how: 'Przedramię na ramie stojaka, łokieć na wysokości barku. Obracasz tułów od ręki, aż poczujesz klatkę i przód barku.' },
  najszersze: { name: 'Najszersze przy ławce', dose: '2 × 40 s', t: 40, how: 'Klęczysz przed ławką, łokcie na ławce, dłonie razem. Cofasz biodra i opuszczasz klatkę w dół.' },
  tyl_barku:  { name: 'Tył barku, ręka przez klatkę', dose: '30 s na stronę', t: 30, how: 'Prosta ręka przez klatkę, drugą dociągasz ją za łokieć. Bark w dół, z dala od ucha.' },
  triceps:    { name: 'Triceps za głową', dose: '30 s na stronę', t: 30, how: 'Siedząc, łokieć w górę, dłoń między łopatki. Drugą ręką lekko dociskasz łokieć.' },
  roller_szy: { name: 'Roller: szyja', dose: '1 min', t: 60, how: 'Leżysz, roller pod karkiem. Powoli obracasz głowę w lewo i w prawo, bez nacisku.' },
  skip:       { name: 'Skipy i podskoki w miejscu', dose: '2 × 20 s', t: 20, how: 'Skip A w miejscu (kolano do biodra, szybka stopa), potem lekkie podskoki z kostek. Szybko, ale bez napinania się.' },
  pogo_lekko: { name: 'Pogo na pół gwizdka', dose: '2 × 10', how: 'Niskie odbicia z kostek na ok. 50% siły. Stopy szybko odbijają się od podłogi, kolana prawie proste.' },
  wyjscia:    { name: 'Wyjścia z gumą narastająco', dose: '3 wyjścia: 50, 70, 90%', how: 'Guma na biodrach. 3–4 kroki jak do sprintu, każde wyjście mocniej. Ostatnie prawie na maksa. Przygotowuje do sprintów i skoków.' },
  dostawne:   { name: 'Kroki dostawne bokiem', dose: '2 × 5 m na stronę', how: 'Nisko na ugiętych nogach, stopy się nie łączą. Pierwsze przejście spokojnie, drugie szybciej.' },
  pompki_rozg:{ name: 'Pompki na poręczach, narastająco', dose: '5 spokojnie + 3 szybko', how: 'Najpierw 5 spokojnych pompek z pełnym zakresem, potem 3 szybkie, bez odrywania dłoni. Przygotowuje do pompek eksplozywnych i wyciskania.' },
  biceps_r:   { name: 'Biceps i przedramię przy ścianie', dose: '30 s na stronę', t: 30, how: 'Dłoń płasko na ścianie za sobą, palce w dół, prosta ręka. Powoli obracasz tułów od ściany.' },
  oddech:     { name: 'Oddychanie 90/90', dose: '5 długich oddechów', how: 'Leżysz, stopy na ścianie, biodra i kolana pod kątem prostym. Wdech nosem, długi wydech ustami, żebra opadają w dół, lędźwia płasko.' },
};

export const WARM = {
  // plan v3.1
  gora_moc: ['rower5', 'roller_pl', 'pist_gora', 'passthru', 'pullapart', 'pompki_lop', 'zwis_lop', 'pompki_rozg'],
  gora_rot: ['rower5', 'roller_pl', 'pist_gora', 'passthru', 'pullapart', 'ksiazka', 'wgs', 'pompki_lop', 'zwis_lop'],
  dol_moc:  ['rower5', 'pist_dol', 'kostka', 'wgs', 'wymachy', 'mostek', 'wykrok_bw', 'boczny_bw', 'skip', 'pogo_lekko', 'wyjscia'],
  dol_bok:  ['rower5', 'pist_dol', 'kostka', 'wgs', 'wymachy', 'mostek', 'wykrok_bw', 'boczny_bw', 'dostawne', 'skip', 'pogo_lekko'],
  dol:   ['rower5', 'pist_dol', 'pist_czw', 'kostka', 'wgs', 'wymachy', 'mostek', 'wykrok_bw', 'deadbug_r'],
  gora:  ['rower5', 'roller_pl', 'pist_gora', 'passthru', 'pullapart', 'pompki_lop', 'zwis_lop', 'ksiazka'],
  cale:  ['rower5', 'roller_pl', 'pist_dol', 'pist_czw', 'wgs', 'mostek', 'wykrok_bw', 'pullapart', 'pompki_lop'],
  kond:  ['rower_stop', 'wymachy', 'wgs', 'boczny_bw', 'mostek'],
};
export const COOL = {
  // plan v3.1
  gora_v3:  ['klatka', 'najszersze', 'tyl_barku', 'triceps', 'biceps_r', 'zginacz', 'oddech'],
  dol_v3:   ['udo_przod', 'zginacz', 'dwojki', 'zaba', 'czworka', 'lydka', 'pist_dol', 'oddech'],
  dol:   ['udo_przod', 'zginacz', 'dwojki', 'zaba', 'czworka', 'lydka', 'pist_dol', 'oddech'],
  gora:  ['klatka', 'najszersze', 'tyl_barku', 'triceps', 'zginacz', 'roller_szy', 'oddech'],
  cale:  ['udo_przod', 'zginacz', 'dwojki', 'klatka', 'najszersze', 'czworka', 'lydka', 'oddech'],
  kond:  ['rower_luz', 'udo_przod', 'zginacz', 'dwojki', 'lydka', 'oddech'],
};

// Lekkie dni = kroki po kolei (na zegarku z minutnikiem). t = sekundy minutnika, cardio = pokazuje tętno 125–140.
const HOW_JEZYK = 'Stanie na jednej nodze na jeżyku. 30–45 s na nogę, potem z zamkniętymi oczami albo sięganie drugą nogą w 3 kierunkach.';
const HOW_BIEZNIA = 'Tętno 125–140. Start: 6 km/h, nachylenie 8. Za nisko: nachylenie do 10, potem prędkość do 6,5. Za wysoko: zmniejsz nachylenie. Nie trzymaj się poręczy.';
const HOW_ROWER = 'Opór taki, żeby tętno było 125–140. Czujesz wysiłek, ale możesz mówić pełnymi zdaniami.';
const CZWORKI = { id: 'czworki', label: 'Czwórki i biodra', dose: '5 min', t: 300, how: 'Pistolet na przód uda 1 min na nogę, przód uda leżąc na boku 2 × 40 s, zginacz biodra w półklęku 2 × 40 s. Możesz to robić codziennie, też w przerwie od pracy.' };
const MOB_TAIL = [
  { id: 'jezyk', label: 'Jeżyk', dose: '5–10 min', t: 300, how: HOW_JEZYK },
  CZWORKI,
  { id: 'zginacz', label: 'Zginacz biodra w półklęku', dose: '2 × 40 s na stronę', t: 40, how: DRILLS.zginacz.how },
  { id: 'couch', label: 'Couch stretch', dose: '2 × 40 s na stronę', t: 40, how: 'Kolano przy ścianie (albo ławce), stopa w górę po ścianie, druga noga z przodu w wykroku. Napnij pośladek, tułów prosto.' },
  { id: 'ksiazka', label: 'Otwieranie książki', dose: '8 na stronę', how: DRILLS.ksiazka.how },
  { id: 'roller', label: 'Roller: odcinek piersiowy', dose: '1 min', t: 60, how: DRILLS.roller_pl.how },
  { id: 'oddech', label: 'Oddychanie 90/90', dose: '5 długich oddechów', how: DRILLS.oddech.how },
];
const CHK_SR = [
  { id: 'bieznia', label: 'Bieżnia pod górę', dose: '25 min · 6 km/h · nachylenie 8–10', t: 1500, cardio: true, how: HOW_BIEZNIA },
  { id: 'rower_tlen', label: 'Rower, spokojnie', dose: '15 min', t: 900, cardio: true, how: HOW_ROWER },
  { id: 'ytw', label: 'Y-T-W na skosie', dose: '8 × Y, T i W', how: 'Leżysz brzuchem na ławce skośnej, lekkie hantle albo bez. Ręce w kształt Y, potem T, potem W. Łopatki w dół i do siebie.' },
  { id: 'facepull', label: 'Face pull z gumą', dose: '2–3 × 15', how: 'Guma zaczepiona na wysokości twarzy. Ciągniesz do czoła, łokcie wysoko, na końcu obracasz dłonie do tyłu.' },
  { id: 'chintuck', label: 'Chin tuck / izometria szyi', dose: '10 × 5 s + 4 × 10 s', how: 'Cofasz brodę prosto do tyłu (podwójny podbródek), 5 s, 10 razy. Potem dłoń przy czole, z tyłu i z boków głowy, pchasz głową w dłoń 10 s.' },
  { id: 'wis', label: 'Wis na drążku', dose: '3 × 20–40 s', t: 30, how: 'Luźny zwis. Rozciąga najszersze i odciąża kręgosłup.' },
  ...MOB_TAIL,
];
const CHK_LONG = [
  { id: 'bieznia', label: 'Bieżnia pod górę', dose: '30 min · 6 km/h · nachylenie 8–10', t: 1800, cardio: true, how: HOW_BIEZNIA },
  { id: 'rower_tlen', label: 'Rower, spokojnie', dose: '15 min', t: 900, cardio: true, how: HOW_ROWER },
  ...MOB_TAIL,
];
const CHK_NDZ = [
  { id: 'spacer', label: 'Spacer', dose: '20–60 min', t: 1200, minutes: [20, 30, 45, 60] },
  CZWORKI,
  { id: 'mobilnosc', label: 'Mobilność', dose: '20 min', t: 1200, how: 'Przód uda leżąc na boku, zginacz biodra, tył uda z gumą, żaba, „4” leżąc, łydka przy ścianie, klatka w ramie stojaka, oddychanie 90/90. Po 2 × 40 s.' },
  { id: 'pistolet', label: 'Pistolet do masażu', dose: '30–60 s na partię', how: 'Uda, pośladki, łydki, przywodziciele, klatka.' },
  { id: 'sauna', label: 'Sauna' },
];
const CHK_SOB = [
  { id: 'skakanka', label: 'Skakanka albo pogo (start)', dose: '3 × 30 s', t: 30, how: 'Rozgrzewka stóp i łydek przed interwałami: skakanka albo niskie odbicia w miejscu. Tylko tam, gdzie nie ma sufitu nad głową.' },
  { id: 'jezyk', label: 'Jeżyk', dose: '5 min', t: 300, how: HOW_JEZYK },
  CZWORKI,
  { id: 'sauna', label: 'Sauna' },
];

export const COND_VARIANTS = {
  '4x4':  { name: 'Rower 4×4 min', rounds: 4, work: 240, rest: 180, goal: 'Mocno, ale równo. Ok. 90–95% tętna maks.', restGoal: 'Lekko kręcisz.' },
  '3x3':  { name: 'Rower 3×3 min', rounds: 3, work: 180, rest: 180, goal: 'Mocno, ale równo.', restGoal: 'Lekko kręcisz.' },
  '30/30':{ name: '30/30', rounds: 10, work: 30, rest: 30, goal: 'Szybko, na ok. 8/10.', restGoal: 'Luźno.' },
  '15/15':{ name: '15/15', rounds: 16, work: 15, rest: 15, goal: 'Szybko, na ok. 8/10.', restGoal: 'Luźno.' },
  'SIT':  { name: 'SIT · sprinty', rounds: 5, work: 20, rest: 180, goal: 'Na maksa, 100%.', restGoal: 'Bardzo lekko, odpocznij.' },
  '3x4':  { name: 'Rower 3×4 min', rounds: 3, work: 240, rest: 180, goal: 'Mocno, ale równo. Ok. 90–95% tętna maks.', restGoal: 'Lekko kręcisz.' },
  'zrywy':{ name: 'Zrywy 6 s', rounds: 12, work: 6, rest: 24, goal: 'Maksymalny zryw.', restGoal: 'Luźno.' },
};

// Tydzień docelowy (od tygodnia 3).
export const WEEK = {
  pon: { title: 'Dół · siła', type: 'strength', intensity: 3, minutes: 70, legs: true, warm: 'dol', cool: 'dol', items: [
    I('skok_dal', 3, 4, 90), I('wykrok_prz', 4, 6, 150, { main: true }), I('mostek_hantel', 4, 8, 150, { main: true }),
    I('stepup', 3, 10, 90), I('nordic', 2, 5, 120), I('wspiecia_jn', 3, 12, 60), I('unoszenie_kolan', 3, 12, 60), I('deadbug', 3, 10, 45) ] },
  wt: { title: 'Góra · siła', type: 'strength', intensity: 3, minutes: 90, cond: '4x4', warm: 'gora', cool: 'gora', items: [
    I('bench', 4, 5, 180, { main: true }), I('pullup_w', 4, 5, 180, { main: true }), I('row_incl', 3, 8, 120),
    I('ohp_seated', 3, 8, 120), I('iso_bark', 3, 6, 60) ] },
  sr: { title: 'Tlen i mobilność', type: 'light', intensity: 1, minutes: 45, checklist: CHK_SR },
  czw: { title: 'Dół · objętość', type: 'strength', intensity: 2, minutes: 70, legs: true, warm: 'dol', cool: 'dol', items: [
    I('wykroki_chodz', 3, 10, 120, { main: true }), I('wykrok_miejsce', 3, 8, 120), I('wykrok_bok', 3, 8, 90), I('mostek_jn', 3, 10, 90),
    I('slizgi', 3, 10, 90), I('reverse_nordic', 2, 6, 90), I('copenhagen', 3, 20, 60), I('zgiecie_biodra', 2, 12, 45),
    I('wspiecia_siedz', 3, 15, 60), I('pallof', 3, 10, 45) ] },
  pt: { title: 'Góra · objętość', type: 'strength', intensity: 2, minutes: 70, warm: 'gora', cool: 'gora', items: [
    I('incline_db', 4, 10, 120, { main: true }), I('pullup', 3, 8, 120), I('dips', 3, 10, 90), I('aus_row', 3, 10, 90),
    I('cable_row', 3, 12, 60), I('lateral', 3, 15, 60), I('face_pull', 3, 15, 45), I('curl_ez', 3, 10, 60),
    I('skull_ez', 3, 10, 60), I('suitcase', 3, 30, 90) ] },
  sob: { title: 'Kondycja', type: 'cond', intensity: 3, minutes: 35, warm: 'kond', cool: 'kond', checklist: CHK_SOB, condChoice: ['30/30', '15/15', 'SIT', 'zrywy'] },
  ndz: { title: 'Odpoczynek', type: 'rest', intensity: 0, minutes: 20, checklist: CHK_NDZ },
};

// Tygodnie 1–2: powrót, 3× całe ciało, mniej serii.
export const RETURN = {
  pon: { title: 'Całe ciało A', type: 'strength', intensity: 2, minutes: 60, warm: 'cale', cool: 'cale', items: [
    I('bench', 3, 6, 150, { main: true }), I('wykrok_prz', 3, 8, 120, { main: true }), I('pullup', 3, 6, 120), I('mostek_hantel', 3, 10, 120),
    I('row_incl', 2, 10, 90), I('deadbug', 2, 10, 45) ] },
  wt: { title: 'Tlen i mobilność', type: 'light', intensity: 1, minutes: 40, checklist: CHK_SR },
  sr: { title: 'Całe ciało B', type: 'strength', intensity: 2, minutes: 60, warm: 'cale', cool: 'cale', items: [
    I('incline_db', 3, 10, 120, { main: true }), I('wykroki_chodz', 3, 10, 120), I('aus_row', 3, 10, 90), I('stepup', 2, 10, 90),
    I('ohp_seated', 2, 10, 90), I('pallof', 2, 10, 45), I('suitcase', 2, 30, 90) ] },
  czw: { title: 'Spokojne interwały', type: 'cond', intensity: 1, minutes: 30, warm: 'kond', cool: 'kond', checklist: [MOB_TAIL[0], CZWORKI], condChoice: ['3x3'] },
  pt: { title: 'Całe ciało C', type: 'strength', intensity: 2, minutes: 60, warm: 'cale', cool: 'cale', items: [
    I('dips', 3, 8, 120), I('wykrok_miejsce', 3, 8, 120), I('pullup', 3, 6, 120), I('mostek_jn', 2, 10, 90),
    I('nordic', 2, 3, 120), I('face_pull', 2, 15, 45), I('copenhagen', 2, 15, 60) ] },
  sob: { title: 'Dłuższy tlen', type: 'light', intensity: 1, minutes: 45, checklist: CHK_LONG },
  ndz: WEEK.ndz,
};


// Plan v3.1 „Czołg” (plan_v3.md), od tygodnia V3_FROM (14.12.2026 przy starcie 23.11).
// Blok 4 tygodnie: 1 wejście (s1 = mniej serii, r1 = mniej powt.), 2–3 pełne serie, 4 deload.
// Powtórzenia = górna granica zakresu: gdy wszystkie serie ją robią, ciężar rośnie.
export const V3_FROM = 4;
const CHK_SR_V3 = [
  { id: 'ytw', label: 'Y-T-W na skosie', dose: '2 × 8', how: 'Leżysz brzuchem na ławce skośnej, lekkie hantle albo bez. Ręce w kształt Y, potem T, potem W. Łopatki w dół i do siebie.' },
  { id: 'facepull', label: 'Face pull z gumą', dose: '3 × 15', how: 'Guma zaczepiona na wysokości twarzy. Ciągniesz do czoła, łokcie wysoko, na końcu obracasz dłonie do tyłu.' },
  { id: 'wis', label: 'Wis na drążku', dose: '3 × 30 s', t: 30, how: 'Luźny zwis. Rozciąga najszersze i odciąża kręgosłup.' },
  { id: 'jezyk', label: 'Jeżyk', dose: '5 min', t: 300, how: HOW_JEZYK },
  CZWORKI,
];
const CHK_ORLIK = [
  { id: 'orlik', label: 'Gierka na orliku', dose: '60–90 min', minutes: [60, 75, 90], how: 'Liczy się jako kondycja. Przed grą 10 min rozgrzewki: trucht, wymachy, kilka przyspieszeń.' },
  CZWORKI,
  { id: 'sauna', label: 'Sauna' },
];
export const V3 = {
  pon: { title: 'Góra A · siła', type: 'strength', intensity: 3, minutes: 65, warm: 'gora_moc', cool: 'gora_v3', items: [
    I('pompki_eksp', 3, 3, 90), I('bench', 4, 5, 180, { main: true, s1: 3 }), I('pullup_w', 4, 5, 180, { main: true, s1: 3 }),
    I('dips_w', 2, 8, 120), I('row_incl', 3, 8, 120), I('iso_bark', 4, 6, 60),
    I('pallof_ciezki', 3, 25, 45), I('suitcase', 3, 30, 45) ] },
  wt: { title: 'Dół A · moc i siła', type: 'strength', intensity: 3, minutes: 65, legs: true, warm: 'dol_moc', cool: 'dol_v3', items: [
    I('pogo', 2, 10, 60), I('sprint_guma', 6, 1, 90, { s1: 5 }), I('skok_dal', 3, 3, 90), I('lyzwiarz', 3, 3, 60),
    I('wykrok_wst', 4, 6, 180, { main: true, s1: 3 }), I('mostek_hantel', 4, 10, 120, { main: true, s1: 3 }),
    I('nordic', 3, 5, 120), I('wspiecia_jn', 3, 10, 45), I('copenhagen_dyn', 2, 12, 60, { r1: 5 }), I('wykrok_bok', 2, 6, 60), I('deadbug', 2, 8, 45) ] },
  sr: { title: 'Kondycja 4×4 i postawa', type: 'cond', intensity: 2, minutes: 45, warm: 'kond', cool: 'kond', checklist: CHK_SR_V3, condChoice: ['4x4'] },
  czw: { title: 'Góra B · objętość', type: 'strength', intensity: 3, minutes: 75, warm: 'gora_rot', cool: 'gora_v3', items: [
    I('pallof_punch', 3, 4, 60), I('pivot_rip', 3, 4, 60), I('bench_waski', 3, 8, 150, { main: true }),
    I('incline_db', 3, 10, 90, { s1: 2 }), I('pullup_chin', 3, 10, 90), I('row_poziom', 3, 12, 90), I('lateral', 4, 15, 60, { s1: 3 }),
    I('curl_ez', 3, 10, 60), I('skull_ez', 3, 10, 60), I('curl_hammer', 2, 12, 45), I('lina_tri', 2, 15, 45), I('carry_klatka', 2, 30, 60) ] },
  pt: { title: 'Dół B · moc w bok', type: 'strength', intensity: 3, minutes: 60, legs: true, warm: 'dol_bok', cool: 'dol_v3', items: [
    I('marsz_bok', 3, 1, 60), I('skok_jn', 2, 4, 60), I('pogo', 1, 10, 60), I('wykroki_chodz', 3, 10, 120, { main: true }),
    I('stepup', 2, 8, 90), I('mostek_jn', 3, 10, 90, { s1: 2 }), I('slizgi', 3, 12, 90), I('reverse_nordic', 2, 8, 60),
    I('wspiecia_siedz', 3, 15, 45), I('farmer', 3, 30, 60) ] },
  sob: { title: 'Orlik', type: 'light', intensity: 3, minutes: 90, checklist: CHK_ORLIK },
  ndz: WEEK.ndz,
};

export const DAY_KEYS = ['pon', 'wt', 'sr', 'czw', 'pt', 'sob', 'ndz'];
export const DAY_SHORT = { pon: 'PON', wt: 'WT', sr: 'ŚR', czw: 'CZW', pt: 'PT', sob: 'SOB', ndz: 'NDZ' };
export const DAY_LONG = { pon: 'Poniedziałek', wt: 'Wtorek', sr: 'Środa', czw: 'Czwartek', pt: 'Piątek', sob: 'Sobota', ndz: 'Niedziela' };

export const blockWeek = week => ((week - V3_FROM) % 4 + 4) % 4 + 1;
const V3_PH = {
  1: { id: 'wejscie', name: 'Wejście', note: 'Mniej serii. Seria szczytowa na RPE 8.' },
  2: { id: 'narastanie', name: 'Narastanie', note: 'Pełne serie. Seria szczytowa RPE 8–9.' },
  3: { id: 'szczyt', name: 'Szczyt', note: 'Najcięższy tydzień. Seria szczytowa RPE 9.' },
  4: { id: 'deload', name: 'Deload', note: 'Ok. 40% mniej serii, seria szczytowa RPE 7.' },
};
export function phaseFor(week) {
  if (week >= V3_FROM) return V3_PH[blockWeek(week)];
  if (week <= 2) return { id: 'powrot', name: 'Powrót', note: 'Lekko: 3–4 powt. w zapasie, ciężar nie rośnie.' };
  if (week <= 5) return { id: 'fundament', name: 'Fundament', note: '' };
  if (week === 6 || week === 11) return { id: 'deload', name: 'Deload', note: 'Mniej serii, spokojna kondycja.' };
  if (week <= 10) return { id: 'sila', name: 'Siła', note: 'Mniej powtórzeń w głównych.' };
  return { id: 'przedsezon', name: 'Przedsezon', note: '' };
}

export const variantOf = week => (week >= V3_FROM ? 'v3' : week <= 2 ? 'r' : 'w');
const baseDay = (week, dayKey) => ({ r: RETURN, w: WEEK, v3: V3 })[variantOf(week)][dayKey];

// Plan bazowy dnia (bez korekt fazy) – z edycjami użytkownika, jeśli są.
export function baseItems(week, dayKey, cfg = {}) {
  const v = variantOf(week);
  const base = baseDay(week, dayKey);
  if (!base.items) return null;
  const ed = cfg.edits?.[`${v}:${dayKey}`];
  if (ed) return JSON.parse(JSON.stringify(ed)).filter(it => EX[it.ex]);
  return base.items.map((it, idx) => {
    const sw = cfg.swaps?.[`${v}:${dayKey}:${idx}`];
    return { ...it, ex: sw && EX[sw] ? sw : it.ex };
  });
}
export const defaultItems = (week, dayKey) => JSON.parse(JSON.stringify(baseDay(week, dayKey).items || []));

// Zwraca plan dnia dla danego tygodnia, z edycjami i korektą fazy.
export function dayPlan(week, dayKey, cfg = {}) {
  const ph = phaseFor(week);
  const v = variantOf(week);
  const base = baseDay(week, dayKey);
  const bw = v === 'v3' ? blockWeek(week) : 0;
  const d = JSON.parse(JSON.stringify({ ...base, items: undefined }));
  d.key = dayKey; d.phase = ph; d.variant = v; d.edited = !!cfg.edits?.[`${v}:${dayKey}`];
  d.warm = d.warm ? WARM[d.warm] : null; d.cool = d.cool ? COOL[d.cool] : null;
  const items = baseItems(week, dayKey, cfg);
  if (items) {
    d.items = items.map((it, idx) => {
      if (bw === 1 && it.s1) it.sets = it.s1;
      if (bw === 1 && it.r1) it.reps = it.r1;
      if (ph.id === 'deload') it.sets = Math.max(1, Math.round(it.sets * 0.6));
      if (ph.id === 'sila' && it.main) it.reps = Math.max(3, it.reps - 2);
      if (ph.id === 'przedsezon' && !it.main) it.sets = Math.max(2, it.sets - 1);
      it.idx = idx;
      return it;
    });
  }
  if (ph.id === 'deload') {
    if (d.cond) delete d.cond;
    if (d.type === 'cond') { d.warm = null; d.cool = null; d.type = 'light'; d.title = 'Spokojny tlen'; d.checklist = [{ id: 'tlen', label: 'Spokojny rower albo marsz', dose: '30–40 min', t: 1800, cardio: true, minutes: [30, 40], how: HOW_ROWER }, ...(d.checklist || [])]; delete d.condChoice; }
  }
  if (ph.id === 'fundament' && week === 3 && d.cond === '4x4') d.cond = '3x3';
  if (bw === 1 && d.condChoice?.[0] === '4x4') d.condChoice = ['3x4'];
  return d;
}

// Własne ćwiczenia (z ustawień) dopisują się do katalogu.
const BANNED = /przysiad|squat|martw|deadlift|\brdl\b|good ?morning|wall ?sit|swing/i;
export const isBanned = name => BANNED.test(name || '');
export function registerCustom(custom = {}) { for (const [id, e] of Object.entries(custom)) EX[id] = { ...e, custom: true }; }
export const PATTERN_NAMES = { moc: 'Moc', kolano: 'Nogi · kolano', biodro: 'Nogi · biodro', pchanie_poz: 'Wypychanie poziome', pchanie_pion: 'Wypychanie pionowe', barki: 'Barki', kontakt: 'Kontakt', ciag_pion: 'Przyciąganie pionowe', ciag_poz: 'Przyciąganie poziome', ramiona: 'Ramiona', carry: 'Carry', core: 'Core', lydki: 'Łydki', wlasne: 'Własne' };

export function alternatives(exId) {
  const p = EX[exId]?.p;
  return Object.keys(EX).filter(k => k !== exId && EX[k].p === p);
}

export const MAIN_LIFTS = ['bench', 'pullup_w', 'mostek_hantel', 'wykrok_wst', 'bench_waski', 'wykroki_chodz', 'wykrok_prz', 'hip_thrust', 'incline_db', 'suitcase'];

// Serie rozgrzewkowe przed pierwszą serią roboczą głównego ćwiczenia.
const BARBELL = ['bench', 'bench_waski', 'hip_thrust'];
export function rampSets(exId, kg) {
  const ex = EX[exId]; if (!ex || ex.unit !== 'kg' || kg == null) return [];
  if (exId === 'pullup_w') return kg > 5 ? [{ kg: 0, reps: 5 }, { kg: Math.round(kg / 2 / 2.5) * 2.5, reps: 3 }] : [{ kg: 0, reps: 5 }];
  if (kg < 12) return [];
  const inc = ex.inc || 2.5; const r = v => Math.round(v / inc) * inc;
  const steps = kg >= 40 ? [[0.5, 8], [0.7, 4], [0.85, 2]] : [[0.6, 6], [0.8, 3]];
  const out = BARBELL.includes(exId) && kg > 30 ? [{ kg: 20, reps: 10 }] : [];
  for (const [f, reps] of steps) { const v = r(kg * f); if (v > 0 && v < kg && !out.some(o => o.kg >= v)) out.push({ kg: v, reps }); }
  return out;
}
