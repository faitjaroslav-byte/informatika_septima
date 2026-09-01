# Mapa učiva, výstupů ŠVP a kompetencí

Tento dokument je interní pracovní mapa pro učebnici **Informatika 3.AJ - Algoritimizace a Micro:bit**. Slouží autorovi a editorovi knihy, nikoli jako součást studentské verze publikované přes GitHub Pages / Cloudflare Pages.

Mapa propojuje:

- strukturu učebnice,
- výstupy ŠVP pro předmět Informatika v septimě,
- rozvíjené kompetence,
- průřezová témata a přesahy,
- místa, která je potřeba při dalším rozpracování hlídat.

## Zdrojová opora

- `resources/Moje_skola_osnovy_2_2022 (1).pdf`, strana PDF 170
- aktuální kapitoly v `docs/cs/`
- `project-docs/PROJECT_STANDARD.md`

## Jak mapu číst

Učebnice je stavěna jako postupný přechod od algoritmického myšlení k programování fyzického zařízení. První blok vytváří společný jazyk pro zadávání, čtení a ověřování postupů. Druhý blok rozvíjí základní programové konstrukce. Třetí a čtvrtý blok převádějí tyto konstrukce do prostředí Micro:bitu, práce se vstupy, výstupy, senzory a daty. Závěrečný blok má vést k ladění, komunikaci mezi deskami a skupinovému projektu.

## Přehledový diagram

```mermaid
flowchart TD
    A["A. Algoritmické myšlení a zápis postupů<br/>Lekce 1-2"] --> B["B. Podmínky, větvení a opakování<br/>Lekce 3-4"]
    B --> C["C. Vývoj programu pro Micro:bit<br/>Lekce 5-6"]
    C --> D["D. Senzory, události, proměnné a data<br/>Lekce 7-8"]
    D --> E["E. Testování, ladění a projektová aplikace<br/>Lekce 9-10"]

    A -.-> A1["algoritmus, vlastnosti, vstup, výstup"]
    A -.-> A2["přirozený jazyk, diagram, program"]
    B -.-> B1["podmínky, složené podmínky, cykly"]
    C -.-> C1["MakeCode, simulátor, nahrání do desky"]
    C -.-> C2["grafické a zvukové výstupy"]
    D -.-> D1["tlačítka, gesta, teplota, světlo, kompas"]
    D -.-> D2["proměnné a stav programu"]
    E -.-> E1["ladění, vylepšování, spolupráce desek"]
```

## Detailní mapování po blocích

| Blok | Lekce | Hlavní obsah | Vazba na ŠVP | Hlavní kompetence |
|---|---:|---|---|---|
| A. Algoritmické myšlení a zápis postupů | 1-2 | Pojem algoritmus, vlastnosti algoritmu, vstupy a výstupy, převod mezi slovním popisem, diagramem a programem, hodnocení srozumitelnosti zápisu | Žák vysvětlí algoritmus, rozpozná algoritmický postup, převádí různé zápisy a hodnotí jejich jednoznačnost | k učení, k řešení problémů, komunikativní, digitální |
| B. Podmínky, větvení a opakování | 3-4 | Rozhodování, jednoduché a složené podmínky, cykly, konečnost, okrajové případy, chyby v postupu | Žák analyzuje problém, charakterizuje vstupy, rozpozná problematická místa, používá větvení a opakování | k řešení problémů, k učení, pracovní, digitální |
| C. Vývoj programu pro Micro:bit | 5-6 | MakeCode, simulátor, nahrání programu, světelný displej, ikony, text, zvukové výstupy, události od uživatele | Žák vytvoří program pro desku, nahraje jej, otestuje funkčnost a ovládá světelné i zvukové výstupy | digitální, pracovní, k řešení problémů |
| D. Senzory, události, proměnné a data | 7-8 | Tlačítka, gesta, teplota, osvětlení, magnetické pole, azimut, proměnné, čítače, stav programu, zpracování dat ze senzorů | Žák vytvoří program zpracovávající informace z okolního světa, použije proměnné pro uchování a zpracování dat | digitální, k řešení problémů, k učení, environmentální přesah |
| E. Testování, ladění a projektová aplikace | 9-10 | Testovací scénáře, hledání a oprava chyb, vylepšování řešení, komunikace mezi deskami, skupinový projekt | Žák otestuje správnost a použitelnost řešení, najde chybu, opraví ji, řeší úlohy vyžadující spolupráci dvou desek | pracovní, sociální a personální, komunikativní, digitální |

## Mapování výstupů ŠVP na konkrétní lekce

| Výstup ŠVP / učivo | Primární lekce | Stav pokrytí | Poznámka pro autora |
|---|---:|---|---|
| Vysvětlí daný algoritmus nebo program | 1, 2, 9 | Silné | Lekce 1-2 budují slovník, lekce 9 převádí vysvětlování do ladění cizího řešení. |
| Určí, zda je daný postup algoritmem | 1, 2 | Silné | Udržet práci s vlastnostmi algoritmu: konečnost, jednoznačnost, proveditelnost, správnost. |
| Využívá různé způsoby zápisu pracovních procesů | 1, 2, 3, 4 | Silné | Přirozený jazyk, diagram, blokový program; dobré je přidávat převody oběma směry. |
| Převádí různé zápisy mezi sebou | 2, 3, 4 | Silné | V každé úloze hlídat, aby žák nejen četl hotový zápis, ale také jej sám převedl. |
| Hodnotí zápisy podle přehlednosti, srozumitelnosti a jednoznačnosti | 2, 9 | Silné | V lekci 9 lze explicitně doplnit rubriku pro čtení cizího programu. |
| Charakterizuje vstupy, pro něž daný algoritmus funguje | 1, 3, 7, 8, 9 | Silné | Vhodné držet pojem okrajový případ i u senzorů: tma, silné světlo, chybné držení desky. |
| Rozpozná problematická místa postupu nebo zápisu | 1, 2, 3, 4, 9 | Silné | Zvlášť zdůraznit nekonečné opakování, nejednoznačné pokračování a nemožný úkon. |
| Analyzuje problém a rozdělí jej na menší části | 1, 2, 5, 9, 10 | Částečné | V lekci 10 doplnit povinný návrhový list: cíl, vstupy, výstupy, části řešení, testy. |
| Rozhodne, co je vhodné řešit algoritmicky, a zdůvodní to | 1, 2, 10 | Částečné | Posílit diskusní otázky u projektů: kdy automatizace pomáhá a kdy zjednodušuje příliš. |
| Vytvoří přehledný program pro konkrétní problém | 5, 6, 7, 8, 9, 10 | Silné | Programy mají být krátké, testovatelné a spojené s fyzickým chováním desky. |
| Používá opakování | 4, 5, 7, 8 | Silné | U Micro:bitu pracovat s blokem `stále opakuj` a vysvětlit rozdíl proti jednorázové události. |
| Používá větvení se složenými podmínkami | 3, 7, 8, 9 | Částečné | Jednoduché podmínky jsou pokryté dobře; složené podmínky je vhodné posílit v senzorových úlohách. |
| Používá proměnné | 8, 9 | Silné | Lekce 8 je hlavní místo pro čítače, stav a uchování hodnoty ze senzoru. |
| Používá seznamy | 10 | Slabé | Zatím není samostatně rozpracováno. Doporučeno vložit do lekce 10 nebo jako rozšiřující část lekce 8. |
| Používá podprogramy s parametry a návratovými hodnotami | 10 | Slabé | V MakeCode lze pracovat s vlastními funkcemi; návratové hodnoty mohou být rozšiřující část v JavaScriptu/Pythonu. |
| Navrhuje, řídí a hodnotí souběh procesů | 5, 7, 10 | Částečné | Události, `stále opakuj` a rádiová komunikace dávají přirozený kontext; je potřeba je výslovně pojmenovat. |
| Vytvoří program pro desku, nahraje jej a otestuje funkčnost | 5, 9 | Silné | Lekce 5 zavádí pracovní postup, lekce 9 jej zpřísňuje testovacím plánem. |
| Ovládá světelné výstupy | 5, 6 | Silné | Ikony, text, vlastní obrazce a čitelnost sdělení na displeji. |
| Ovládá zvukové výstupy | 6 | Silné | Pracovat s hlasitostí, délkou tónu a ohleduplností ve třídě. |
| Reaguje na podněty od uživatele | 5, 6, 7 | Silné | Tlačítka, gesta a jednoduché interakční scénáře. |
| Reaguje na podněty od okolního prostředí | 7, 8 | Silné | Teplota, osvětlení, kompas, magnetické pole, prahové hodnoty. |
| Vytvoří program zpracovávající data ze senzorů k výstupům | 7, 8, 9 | Silné | Klíčový profil celé Micro:bit části. |
| Řeší úlohy vyžadující spolupráci dvou desek | 10 | Slabé | Lekce 10 má být navržena jako hlavní prostor pro rádiovou komunikaci a skupinový projekt. |
| Najde chybu v programu a opraví ji | 9 | Silné | Lekce 9 je vhodné držet jako samostatnou ladicí kapitolu, ne pouze závěrečnou kontrolu. |
| Navrhne a realizuje vylepšení řešení | 9, 10 | Částečné | V závěrečném projektu dát prostor pro iteraci: první verze, test, úprava, druhý test. |

## Gap analýza vůči ŠVP

### Silně pokrytá místa

| Oblast | Pokrytí v učebnici | Proč je pokrytí dostatečné |
|---|---|---|
| Pojem algoritmus a vlastnosti algoritmu | Lekce 1-2 | Učebnice začíná čtením, posuzováním a zápisem postupů před samotným programováním. |
| Různé zápisy algoritmů | Lekce 1-4 | Žáci střídají slovní popis, diagramy, bloky a později program pro Micro:bit. |
| Podmínky a cykly | Lekce 3-4, 7-8 | Konstrukce jsou nejprve oddělené, poté použité v reálných programech se vstupy a senzory. |
| Vývoj programu pro Micro:bit | Lekce 5-9 | Pokryto od vytvoření programu přes simulátor a nahrání až po testování a ladění. |
| Grafické a zvukové výstupy | Lekce 5-6 | Výstupy nejsou jen technická funkce, ale prostředek srozumitelné zpětné vazby. |
| Senzory a data z okolí | Lekce 7-8 | Učebnice pracuje s teplotou, světlem, magnetickým polem, azimutem a stavem programu. |
| Ladění programu | Lekce 9 | Samostatná lekce umožňuje věnovat se hledání příčin, opravě a ověření opravy. |

### Částečně pokrytá místa

| Oblast | Současné pokrytí | Doporučené posílení |
|---|---|---|
| Dekompozice problému | Přítomná v lekcích 1, 2, 5 a 9 | V lekci 10 přidat povinný rozpad projektu na menší části a role ve skupině. |
| Složené podmínky | Přítomné v lekcích 3, 7 a 8 | Doplnit úlohy typu „světlo je nízké a teplota je vysoká“, „tlačítko A nebo gesto zatřesení“. |
| Odpovědnost za důsledky programu | Naznačeno v ladění a výstupech | Výslovně pojmenovat u alarmů, zvuku, falešných hlášení a práce s daty ze senzorů. |
| Souběh procesů | Přítomný v událostech, smyčce `stále opakuj` a plánované komunikaci | Vysvětlit, že Micro:bit reaguje na více druhů událostí, které mohou měnit společný stav. |
| Vylepšování řešení po testu | Lekce 9 a plánovaná lekce 10 | Zavést iteraci jako běžný pracovní rytmus: návrh, program, test, úprava, ověření. |

### Slabě nebo zatím nepokrytá místa

| Oblast ŠVP | Stav | Návrh řešení |
|---|---|---|
| Seznamy | Zatím bez samostatné lekce | Přidat do lekce 10 práci se seznamem naměřených hodnot nebo seznamem zpráv/radio kódů. |
| Podprogramy s parametry | Zatím jen implicitní dekompozice | Zařadit vlastní funkci v MakeCode, například `zobrazStav(teplota)` nebo `zahrajSignal(typ)`. |
| Podprogramy s návratovou hodnotou | Neřešeno v blokové části | Pojmout jako rozšiřující aktivitu v JavaScriptu/Pythonu v MakeCode, aby zůstala přiměřená ročníku. |
| Spolupráce dvou desek | Zatím ponecháno pro lekci 10 | Lekci 10 postavit kolem rádiové komunikace: vysílač, přijímač, společný protokol, test dvojic. |
| Skupinový projekt | Zatím pouze plánované | V lekci 10 připravit projektovou strukturu: zadání, návrh, role, testování, prezentace, reflexe. |

## Doporučení z gap analýzy

1. Lekci 10 navrhnout jako projektovou kapitolu s rádiovou komunikací dvou Micro:bitů.
2. Do lekce 10 vložit miniblok o seznamech, například ukládání posledních měření nebo seznam povolených zpráv.
3. Do lekce 10 vložit vlastní funkce v MakeCode, alespoň s parametrem; návratovou hodnotu nabídnout jako rozšíření.
4. V lekcích 7-9 výslovně pracovat se souběhem událostí: tlačítka, gesta, smyčka `stále opakuj`, příjem rádiové zprávy.
5. U každého většího programu přidat krátkou část „Co se může pokazit a komu to vadí?“, aby se naplnil důraz na důsledky a odpovědnost.
6. V projektové části používat jednotný testovací záznam: očekávané chování, skutečné chování, nalezená příčina, oprava, ověření.

## Rozvíjené kompetence

| Kompetence | Jak se v učebnici rozvíjí | Typické důkazy v žákovské práci |
|---|---|---|
| Kompetence k učení | Žák převádí mezi různými reprezentacemi, porovnává řešení, vrací se k chybě jako ke zdroji poznání | komentovaný algoritmus, opravený diagram, testovací poznámky |
| Kompetence k řešení problémů | Žák rozkládá problém, volí vstupy a výstupy, navrhuje podmínky a ověřuje krajní případy | návrh řešení, rozhodovací tabulka, funkční program po opravě |
| Kompetence komunikativní | Žák vysvětluje postup spolužákovi, zdůvodňuje volbu zápisu, prezentuje projekt | slovní obhajoba, popis programu, závěrečná prezentace |
| Kompetence sociální a personální | Žák spolupracuje při kontrole algoritmů, ladění a skupinovém projektu | rozdělení rolí, záznam společného testování, zpětná vazba ve dvojici |
| Kompetence pracovní | Žák dodržuje pracovní postup v MakeCode, bezpečně zachází s deskou, testuje před odevzdáním | nahraný program, testovací protokol, opravená chyba |
| Kompetence digitální | Žák vytváří programy, používá vstupy a výstupy zařízení, zpracovává data ze senzorů a rozumí omezením digitálního měření | program v MakeCode, senzorová úloha, interpretace naměřených hodnot |
| Kompetence občanská a odpovědnost | Žák zvažuje dopady automatizovaného rozhodnutí, zvukových signálů, chybného měření a falešného výstupu | komentář k rizikům programu, návrh šetrnějšího chování zařízení |

## Průřezová témata a přesahy

| Průřezové téma / přesah | Vazba na učebnici | Vhodné lekce |
|---|---|---:|
| Osobnostní a sociální výchova - Poznávání a rozvoj vlastní osobnosti | Žák sleduje vlastní postup učení, pojmenovává chyby, učí se z testování a oprav | 1, 2, 9 |
| Osobnostní a sociální výchova - Seberegulace, organizační dovednosti a efektivní řešení problémů | Žák plánuje řešení, rozděluje práci na části, hlídá testy a termíny projektu | 3, 4, 9, 10 |
| Osobnostní a sociální výchova - Spolupráce a soutěž | Dvojice a skupiny porovnávají řešení, ladí programy a připravují společný Micro:bit projekt | 2, 5, 9, 10 |
| Osobnostní a sociální výchova - Morálka všedního dne | Programy mají důsledky: rušivý zvuk, falešný alarm, chybné měření, zavádějící sdělení | 6, 7, 8, 10 |
| Osobnostní a sociální výchova - Sociální komunikace | Žák vysvětluje algoritmus, čte cizí zápis, domlouvá protokol komunikace mezi deskami | 1, 2, 9, 10 |
| Environmentální výchova - Člověk a životní prostředí | Micro:bit slouží k pozorování okolí: světlo, teplota, magnetické pole; žák přemýšlí nad limity měření | 7, 8, 10 |

## Poznámka k použití

Tato mapa je živý dokument. Po dopracování lekce 10 je potřeba se k ní vrátit a zkontrolovat zejména:

- zda je dostatečně pokrytá rádiová komunikace dvou desek,
- zda se v učebnici skutečně objeví seznamy,
- zda se žák setká s vlastní funkcí alespoň s parametrem,
- zda je souběh procesů pojmenován srozumitelně a přiměřeně úrovni septimy,
- zda závěrečný projekt obsahuje návrh, testování, opravu, prezentaci a reflexi.
