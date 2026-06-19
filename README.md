# KLAUSEN EXIM SRL pénzügyi kontroll-dashboard

Ez a projektünk egy **working capital fókuszú adatvizualizációs portfólió**, amely a KLAUSEN EXIM SRL pénzügyi működését mutatja be követelések, retúrok, beszállítói kifizetések, banki likviditás és publikus cégminőségi KPI-k alapján.

A célunk az, hogy ne csak az éves árbevételt és profitot vizsgáljuk, hanem azt is, hogy **kitől, mikor és milyen összegben várható pénzbeáramlás**, illetve ezzel szemben **milyen fizetési kötelezettségek jelennek meg**. A dashboardot pénzügyi vezetőknek, ügyvezetőknek és értékesítési vezetőknek készítettük, akik gyorsan szeretnék átlátni a likviditási kockázatokat, az ügyfélkoncentrációt és a cég pénzügyi stabilitását.

## Projekt célja

A projekt fő kérdése az, hogy a vállalat működési pénzáramlása mennyire kiegyensúlyozott. Az elemzésben egyszerre nézzük a vevői követeléseket, a retúrokat és kompenzációkat, a beszállítói fizetéseket, valamint a banki pénzeszközöket. Ezekből olyan KPI-ket és grafikonokat készítettünk, amelyek segítenek értelmezni a cég rövid távú pénzügyi helyzetét.

A dashboardunkban kiemelten figyeljük:

- mely csatornákban koncentrálódik a nettó követelésállomány;
- mely hónapokban várható a legnagyobb pénzbeáramlás;
- kik azok az ügyfelek, akiknél a legnagyobb tartozás található;
- milyen arányban vannak lejárt, rövid, közepes vagy hosszabb lejáratú követelések;
- hogyan viszonyulnak a beszállítói fizetések a banki likviditáshoz;
- hogyan alakult a ROA, ROE, Return of sales és eladósodottság 2024 és 2025 között.

## Felhasznált adatok

A működési adatok a csatolt **MINDEN(1).xlsx** Excel-munkafüzetből származnak. A munkafüzet több pénzügyi táblát tartalmaz, többek között követeléseket, retúrokat és kompenzációkat, beszállítói kifizetéseket, banki egyenlegeket és lekötött betéteket.

A projektben az Excel-adatokat weboldalon használható struktúrába rendeztük, majd Vega-Lite vizualizációkkal jelenítettük meg. A vállalati pénzügyi mutatók értelmezéséhez publikus cégadatokat is felhasználtunk a KLAUSEN EXIM SRL-ről, CUI: 6839312.

## Adatkomplexitás

A dashboard több mint **2 800 dokumentumszintű adatpontot** használ követelés és retúr/kompenzáció szinten. Az adatok több dimenzióban jelennek meg: partner, csatorna, dátum, dokumentumtípus, lejárati sáv, deviza és összeg szerint.

A beadandó elvárásának megfelelően a projektünk 5–8 adatvizualizációból álló, összefüggő portfólió. A mostani verzióban **8 Vega-Lite grafikon** és **16 KPI-kártya** szerepel. Az 1. és 2. ábrán a jobb olvashatóság érdekében K RON egységet használunk, vagyis az értékek ezres RON-ban jelennek meg. A többi ábrán és KPI-kártyán az összegek RON-ban szerepelnek.

## KPI mutatók

A dashboardban szereplő KPI-k azt mutatják meg, hogy mennyi pénz várható be, mennyi fizetési kötelezettség van, mekkora banki likviditás áll rendelkezésre, és hogyan értelmezhető a cég pénzügyi minősége.

A fő KPI-csoportok:

- követelésállomány és retúrok;
- nettó követelés;
- beszállítói fizetési kötelezettségek;
- banki likviditás;
- working liquidity;
- ROA;
- ROE;
- Return of sales;
- eladósodottság.

## Vizualizációk

### 1. Nettó követelés csatornánként

Az első ábra teljes szélességben mutatja meg, hogy mely értékesítési csatornákban koncentrálódik a nettó követelésállomány. Itt K RON egységet használunk, hogy a nagyobb összegek könnyebben összehasonlíthatók legyenek.

### 2. Havi beáramlási kép

A második ábra a 2026. május–július közötti fő beáramlási időszakra fókuszál. Ezt azért választottuk, mert ebben az időablakban értelmezhető legjobban a tényleges pénzbeáramlási koncentráció. Az értékek itt is K RON-ban szerepelnek.

### 3. Top ügyfelek, akik tartoznak

Ez az ábra azt mutatja meg, hogy mely partnereknél található a legnagyobb nettó követelés. A cél az ügyfélkoncentráció és a cash-flow kockázat láthatóvá tétele. Ha néhány nagy partnernél halmozódik fel a követelésállomány jelentős része, akkor a vállalat pénzáramlása érzékenyebbé válhat ezeknek a partnereknek a fizetési ritmusára.

### 4. Dokumentumszintű követelések és retúrok

Ez a grafikon dokumentumszinten mutatja be a követeléseket és retúrokat. A vizualizáció több mint 1000 adatponttal dolgozik, ezért jól teljesíti a projekt adatkomplexitási elvárását. A célunk az volt, hogy ne csak összesített értékeket mutassunk, hanem a mögöttes dokumentumszintű eloszlás is látható legyen.

### 5. Lejárati sávok csatornánként

Az ötödik ábra a követelések lejárati szerkezetét mutatja csatornánként. A korábbi, nehezebben értelmezhető ábra helyett itt egy relevánsabb vizualizáció szerepel, amely megmutatja, hogy a követelésállomány mekkora része tartozik lejárt, rövid, közepes vagy hosszabb lejárati kategóriába. Ez a pénzügyi kontroll szempontjából fontosabb, mert közvetlenül kapcsolódik a likviditási kockázathoz.

### 6. Beszállítói kifizetések

Ez az ábra a beszállítói fizetési kötelezettségeket mutatja be. A grafikon segít összevetni, hogy a vállalatnak milyen kifizetési nyomással kell számolnia a vevői követelésekkel szemben.

### 7. Likviditás és banki egyenleg

A hetedik vizualizáció a banki pénzeszközök szerkezetét mutatja devizánként, RON-egyenértékben. Ez segít megérteni, hogy a vállalat rövid távon mekkora pénzügyi pufferrel rendelkezik.

### 8. ROA, ROE, Return of sales és eladósodottság

Az utolsó grafikon a publikus pénzügyi adatokból számolt cégminőségi mutatókat hasonlítja össze. A cél nem pusztán a mutatók bemutatása, hanem az, hogy lássuk, hogyan változott a vállalat eredményessége, tőkeszerkezete és pénzügyi stabilitása 2024-ről 2025-re.

## Részletes cégelemzési értelmezés

2025-ben a vállalat árbevétele 33,64 millió RON volt, ami enyhe javulást jelent a 2024-es 32,12 millió RON-hoz képest. Ez alapján a forgalom pozitív irányba mozdult, de a növekedés mértéke nem volt kiugró. A nettó profit ezzel szemben 4,55 millió RON-ról 2,59 millió RON-ra csökkent, vagyis az árbevétel növekedése mellett az eredményesség romlott. A Return of sales 2024-ben 14,18% volt, 2025-ben viszont 7,69%-ra esett vissza, ami azt mutatja, hogy ugyanakkora árbevételi szint mellett kevesebb eredmény maradt a vállalatnál. A ROA 2024-ben 9,40%, 2025-ben 6,25% volt, ezért az eszközállományhoz viszonyított teljesítmény is gyengült. A ROE 2025-ben továbbra is nagyon magas, 95,62%, de ezt nem lehet önmagában pozitív jelzésként kezelni, mert közben a saját tőke szintje alacsonyabb lett. A 2024-es ROE 97,47% volt, tehát a mutató csak kismértékben csökkent, miközben a profit jelentősen visszaesett. Ez arra utal, hogy a magas ROE-t nem a kiugróan növekvő eredmény, hanem főként a szűk saját tőke bázis magyarázza. Az eladósodottság 2024-ben 90,52%, 2025-ben pedig 93,49% volt, tehát a vállalat finanszírozási szerkezete még inkább kötelezettség-alapúvá vált. A saját tőke 4,67 millió RON-ról 2,70 millió RON-ra csökkent, ami csökkenti a vállalat tőkeoldali biztonsági tartalékát. A kötelezettségek 2025-ben továbbra is magas, 38,64 millió RON-os szinten álltak, miközben a nettó profit már nem érte el az előző évi eredményt. Ezért a vállalat pénzügyi helyzetét egyszerre látjuk működésileg aktívnak és kockázatosabb szerkezetűnek. A dashboard alapján a követelésállomány és a likviditási puffer elemzése különösen fontos, mert a magas kötelezettségszint mellett a beáramló pénzek időzítése közvetlen hatással lehet a rövid távú fizetőképességre.

## Meglátások és további fejlesztések

A dashboard legfontosabb meglátása, hogy a pénzügyi helyzetet nem elég csak árbevétel vagy profit alapján vizsgálnunk. A működés szempontjából legalább ennyire fontos, hogy a vevői követelések mikor érkeznek be, és ezek mennyire fedezik a beszállítói fizetési kötelezettségeket. A KA csatorna és néhány nagyobb partner magas súlya azt mutatja, hogy a vállalat pénzáramlása koncentrált, ezért a fizetési késedelmek gyorsan likviditási nyomást okozhatnak.

További fejlesztésként érdemes lenne ügyfélszintű kockázati pontszámot készítenünk. Ez figyelembe vehetné a nyitott összeget, a lejárati sávot, a retúrok arányát, a partner teljes követelésállományon belüli súlyát és a korábbi fizetési viselkedést. Így nemcsak azt látnánk, hogy ki tartozik sokkal, hanem azt is, hogy melyik partner jelent nagyobb működési kockázatot.

Hasznos bővítés lenne egy automatikus Excel-import folyamat is. Ebben az új havi fájlok feltöltése után a rendszer egységesítené az oszlopneveket, frissítené az adatfájlokat, újraszámolná a KPI-ket, majd automatikusan újrarajzolná a grafikonokat. Így a dashboard nem egyszeri beadandóként, hanem rendszeresen frissíthető pénzügyi kontrollfelületként működne.

Következő lépésként beépíthetnénk egy cash-flow előrejelzést is. Ez a vevői követelések várható beérkezését vetné össze a beszállítói fizetési kötelezettségekkel, és megmutatná, hogy mely hetekben vagy hónapokban alakulhat ki likviditási hiány. Egy másik hasznos bővítés a riasztási rendszer lenne, amely külön jelölné, ha egy nagy partner követelése lejárttá válik, ha egy csatornában nő a koncentráció, vagy ha a banki likviditás rövid távon nem fedezi a fizetendő tételeket.

## Technológia

A projekt egy statikus weboldalként készült, ezért GitHub Pages-en is publikálható. A vizualizációk Vega-Lite és Vega-Embed segítségével jelennek meg.

Felhasznált technológiák:

- HTML
- CSS
- JavaScript
- Vega
- Vega-Lite
- Vega-Embed
- GitHub Pages

## Projekt futtatása Visual Studio Code-ban

A projekt futtatásához a legegyszerűbb megoldás a Live Server használata.

Lépések:

1. Nyissuk meg a projektmappát Visual Studio Code-ban.
2. Telepítsük a **Live Server** bővítményt.
3. Nyissuk meg az `index.html` fájlt.
4. Kattintsunk jobb gombbal az oldalra.
5. Válasszuk az **Open with Live Server** opciót.
6. A projekt megnyílik a böngészőben.

## Projektstruktúra

```text
klausen-exim-dashboard/
├── index.html
└── README.md
```

## Források

- Saját Excel-adatbázis: `MINDEN(1).xlsx`
- Publikus cégadatok: KLAUSEN EXIM SRL, CUI 6839312
- Vizualizációs könyvtár: Vega, Vega-Lite, Vega-Embed
- Példák és inspiráció: Vega-Lite Example Gallery
