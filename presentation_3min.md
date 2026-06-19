# 3 perces bemutató szöveg

Sziasztok, a projektem egy pénzügyi adatvizualizációs dashboard a KLAUSEN EXIM SRL adatai alapján. A fő cél az volt, hogy egy Excelben lévő követelés-, retúr-, beszállítói és banki adatbázisból olyan portfóliót készítsek, amely gyorsan megmutatja a cég rövid távú pénzügyi helyzetét.

A projekt alapgondolata a working capital elemzés. Nem csak azt nézem, hogy mennyi pénz jár a cégnek, hanem azt is, hogy ebből mennyi a nettó követelés a retúrok és kompenzációk után, kik a legnagyobb ügyfelek, milyen beszállítói kifizetések várhatók, és mekkora a banki likviditás. Emellett publikus cégadatokból ROA, ROE, profitráta és eladósodottsági mutatókat is számoltam, hogy a működési adatok mellé legyen egy vállalati minőségi nézőpont is.

A munka első lépése az Excel szerkezetének feltérképezése volt. A fő lapok a DE INCASAT, RETURI SI COMPENSARI, CANAL DE VANZARE, FURNIZORI 1, 2026, DEPOZIT és TOTAL voltak. Ezekből JSON adatfájlokat készítettem, hogy a weboldal egyszerűen, GitHub Pages-en is futtatható legyen. Ezután Vega-Lite grafikonokat építettem, mert így a vizualizációk deklaratívak, átláthatók, és könnyen módosíthatók.

A dashboard nyolc fő vizualizációból áll. Van csatornánkénti nettó követelés, havi bruttó-retúr-nettó idősor, dokumentumszintű scatter plot közel háromezer tétellel, heti beáramlási hőtérkép, top KA ügyfelek, beszállítói kifizetésbontás, banki likviditás devizánként, valamint ROA/ROE alapú KPI-idősor.

A fő tanulság az, hogy a követelésállomány erősen koncentrált a KA csatornában, azon belül néhány nagy partnernél. Ez jó, mert stabil nagy ügyfeleket jelez, de kockázat is: ha ezek a partnerek késnek, az azonnal látszik a cash-flow-ban. A beszállítói fizetések és a banki egyenlegek összevetése alapján a cég működési mozgástere pozitív, de a heti ütemezés figyelése kulcsfontosságú.

A projekt tovább bővíthető lenne automatikus Excel-importtal, lejárt számlák külön jelölésével, devizaárfolyam API-val, ügyfélkockázati pontszámmal és előrejelzéssel a következő hetek cash-flow-jára.
