# PROJECT STANDARD

**Informatika septima / 3. rocnik gymnazia**

*Verze 1.0 - autorsky standard, obsahovy ramec a publikační pravidla pro tuto ucebnici*

| Hlavni zamer | Vytvorit moderni webovou ucebnici informatiky pro septimu osmileteho gymnazia / 3. rocnik ctyrleteho gymnazia. Ucebnice ma byt publikovana v MkDocs Material a obsahove pokryvat zaklady algoritmizace a programovani desky Micro:bit podle SVP Moje skola. |
| --- | --- |

| Charakter projektu | Nejde o akademicka skripta ani o dokumentaci k Micro:bitu. Vysledkem ma byt prakticka ucebnice, ktera vede zaka od pochopeni problemu pres zapis algoritmu az k vytvoreni, otestovani a vylepseni vlastniho programu. |
| --- | --- |

## 1. Ucel a rozsah projektu

Cilem je vytvorit profesionalne pusobici online ucebnici pro 76 vyucovacich hodin informatiky.

Ucebnice ma vysvetlovat:

- co je algoritmus a kdy ma smysl resit problem algoritmicky,
- jak popsat zadani ulohy, vstupy, vystupy a podminky reseni,
- jak prevadet postup mezi prirozenym jazykem, diagramem a programem,
- jak rozdelit problem na mensi casti,
- jak pouzivat podminky, cykly, promenne a seznamy,
- jak vytvorit, nahrat, spustit a otestovat program pro Micro:bit,
- jak pracovat se svetelnymi, zvukovymi a senzorickymi vstupy a vystupy,
- jak ladit program a rozpoznat problematicka mista postupu,
- jak propojit dve desky Micro:bit,
- jak pripravit a obhajit jednoduchy skupinovy projekt.

| Klicovy pozadavek | Ucebnice ma byt prakticka, srozumitelna a primerena gymnazialnim zakum. Nema pusobit jako seznam prikazu ani jako opis dokumentace k hardwaru. |
| --- | --- |

## 2. Zavazne zdrojove materialy

Obsah ucebnice stoji na techto podkladech:

| Zdroj | Role v projektu |
| --- | --- |
| `resources/Moje_skola_osnovy_2_2022 (1).pdf`, strana PDF 170 | Zavazny ramec pro vystupy a ucivo predmetu Informatika septima. |
| `project-docs/PROJECT_STANDARD.md` | Interni autorsky standard pro strukturu, ton a publikacni pravidla. |

| Dulezity princip | SVP neurcuje presne zneni kapitol. Určuje pozadovane vystupy a ucivo, ktere je potreba prevest do srozumitelne a prakticke ucebnice. |
| --- | --- |

## 3. Hlavni didakticky princip

Cela ucebnice je postavena na tomto sledu:

1. pochopit problem a rozhodnout, zda je vhodny pro algoritmicke reseni,
2. popsat zadani, vstupy, vystupy a podminky,
3. zapsat postup prirozenym jazykem, diagramem nebo programem,
4. rozdelit problem na mensi casti,
5. pouzit zakladni programove konstrukce,
6. vytvorit program pro Micro:bit,
7. otestovat a odladit chovani programu,
8. propojit program s realnym okolim pomoci senzoru a vystupu,
9. spolupracovat na projektu a vysvetlit zvolene reseni.

| Hlavni pravidlo | Nejdřív pochopit problem a navrhnout postup, az potom programovat. Micro:bit je prostredek pro overeni algoritmu v realnem svete. |
| --- | --- |

## 4. Charakter vysledne ucebnice

Vysledna ucebnice ma pusobit jako soudoba skolni publikace.

Pozadovane vlastnosti:

- srozumitelna cestina,
- kratke a prehledne odstavce,
- jasne vysvetleni smyslu kazdeho tematu,
- skolni, prakticke a experimentální priklady,
- postupne prakticke ulohy,
- stridme, ale ucelne tabulky a diagramy,
- jednotna struktura napric kapitolami,
- zaverecny projekt s Micro:bitem.

Nepouzivat:

- prehnane marketingovy nebo "AI-like" ton,
- zbytecne abstraktni definice bez prikladu,
- prilis hutny text bez vizualniho cleneni,
- interni autorske poznamky v publikovane casti knihy,
- dlouhe navody k tlacitkum bez vysvetleni smyslu cinnosti.

## 5. Aktualni struktura kurzu

Kniha je rozdelena do 10 hlavnich kapitol:

1. Problem, postup a algoritmus
2. Zapis algoritmu
3. Vstupy, vystupy a podminky
4. Cykly a opakovani
5. Prvni programy pro Micro:bit
6. Svetelne a zvukove vystupy
7. Reakce na uzivatele a okoli
8. Promenne, senzory a data
9. Testovani a ladeni programu
10. Komunikace Micro:bitu a zaverecny projekt

| Poznamka ke strukture | Kapitol je zamerne mene. Orientace v knize ma byt jednoducha, ale uvnitr kapitol je mozne pracovat s kratsimi podkapitolami a praktickymi ukoly. |
| --- | --- |

## 6. Lesson Authoring Guide

Pri tvorbe nove kapitoly musi autor nebo AI nejdrive urcit:

- jakou praktickou situaci kapitola resi,
- jakou dovednost nebo pojem zavadi,
- na co kapitola navazuje,
- jake vystupy ze SVP pokryva,
- co ma zak po precteni umet vytvorit, vysvetlit nebo rozhodnout.

Kapitola ma byt psana jako vedeny vyklad s praktickymi priklady, ne jako encyklopedicke heslo ani jako mechanicky navod k programu.

### 6.1 Doporučeny postup pri tvorbe kapitoly

1. Projit relevantni pozadavky ze SVP.
2. Ujasnit si prakticky skolni nebo projektovy kontext.
3. Sepsat motivaci a vystup kapitoly.
4. Pripravit vyklad po mensich logickych blocich.
5. Doplnit tabulku, diagram, ukazkovy program nebo prakticky ukol tam, kde opravdu pomuze.
6. Uzavrit kapitolu tahakem, checklistem a kratkym shrnutim.

### 6.2 Jazyk a styl

- Psat cesky.
- Pouzivat prirozeny ucebnicovy ton.
- Uprednostnovat konkretni formulace pred frazemi.
- Vysvetlovat pojmy jednoduse, ale ne zjednodusene.
- Volit priklady ze skolni praxe, beznych situaci a jednoduchych experimentu s Micro:bitem.
- U modernich temat doplnit soucasny kontext, pokud je SVP formulovano obecne.

## 7. Sablona kapitoly

Aktualni standard kapitoly:

```markdown
# Kapitola X - Nazev

<div class="lesson-meta">
<strong>Doporuceny cas:</strong> 6-8 vyucovacich hodin<br>
<strong>Vystup kapitoly:</strong> Jednou vetou popis, co ma zak po kapitole umet.
</div>

## Motivace

Kratke vysvetleni, proc se tema ucime a k cemu je potreba.

## Co se naucis

- dovednost 1
- dovednost 2
- dovednost 3

## Vyklad

Vedeny vyklad po mensich logickych blocich.

## Prakticky ukol

Ukol, ktery vede k overitelnemu vystupu.

## Tahak

Strucny prehled nejdulezitejsich pojmu a kroku.

## Co uz umim

Kontrolni seznam dovednosti.

## Navaznost na SVP

- vystup nebo ucivo ze SVP
- vystup nebo ucivo ze SVP
```

## 8. Vizualni a typograficky standard

Vizualni provedeni je zamerne stridme a skolni.

Aktualni principy:

- theme `Material for MkDocs`,
- primarni barva `blue`,
- akcent `teal`,
- prepinac `light / dark mode`,
- jednotne boxy, tabulky a odsazeni,
- dobra citelnost na notebooku, tabletu i mobilu.

Sdilene CSS je v:

- `docs/assets/stylesheets/extra.css`

Pouzivane prvky:

| Prvek | Ucel |
| --- | --- |
| `.lesson-meta` | horni informacni box kapitoly |
| Markdown tabulky | prehledy, srovnani a shrnuti |
| Mermaid diagramy | jednoducha schemata procesu a algoritmu |

| Vizualni princip | Text musi byt dobre citelny, vzdusny a pravidelne cleneny. Tabulky a diagramy maji vyklad zpriehlednit, ne ho nahrazovat. |
| --- | --- |

## 9. Diagramy, tabulky a dalsi vystupy

Pro tuto knihu plati:

- jednoduche procesy lze kreslit v Mermaid,
- algoritmy lze zapisovat prirozenym jazykem, pseudokodem, vyvojovym diagramem nebo blokovym programem,
- tabulky pouzivat pro srovnani, kontrolni seznamy a shrnuti,
- ukazkove programy drzet male a citelne,
- obrazky pouzivat jen tam, kde opravdu pomahaji.

| Doporuceni | Pokud lze vystup rozumne vytvorit v Markdownu nebo Mermaid, ma to prednost pred rastrovym obrazkem. |
| --- | --- |

## 10. Standard zaverecneho projektu

Zaverecny projekt ma propojit hlavni oblasti uciva:

1. popis problemu,
2. navrh algoritmu,
3. vstupy a vystupy,
4. podminky a cykly,
5. promenne a prace s daty,
6. senzory Micro:bitu,
7. svetelne nebo zvukove vystupy,
8. testovani a ladeni,
9. pripadne komunikaci dvou desek,
10. prezentaci a obhajobu reseni.

Projekt ma byt primereny zakum septimy. Nemusi byt rozsahly, ale ma ukazat, ze zak dokaze navrhnout postup, vytvorit funkcni program, otestovat jej a srozumitelne vysvetlit.

## 11. Zasady pro zdroje a interni poznamky

Pro tuto knihu plati:

- zdrojove a metodicke poznamky evidovat pouze v `project-docs/` nebo `README.md`,
- v publikovane ucebnici neuvadet interni redakcni komentare,
- zdroje pouzivat jako podklad, ne jako text k prepisu,
- studentsky text ma byt cisty a srozumitelny.

| Redakcni hranice | Co je interni podklad pro autora, nema se automaticky objevovat v textu pro zaka. |
| --- | --- |

## 12. Repozitar a publikacni konvence

Repo konvence:

| Cesta | Vyznam |
| --- | --- |
| `docs/` | publikovana ucebnice |
| `docs/cs/` | ceske kapitoly |
| `docs/assets/stylesheets/extra.css` | sdilene vizualni upravy |
| `project-docs/` | interni projektova a autorska dokumentace |
| `resources/` | zdrojove podklady |

Publikace na Cloudflare Pages:

| Nastaveni | Hodnota |
| --- | --- |
| Build command | `mkdocs build --strict` |
| Build output directory | `site` |
| Root directory | `/` |

Pokud Cloudflare Pages v build logu nenainstaluje Python zavislosti z `requirements.txt`, pouzit explicitni build command:

```bash
pip install -r requirements.txt && mkdocs build --strict
```

Technicke nastaveni:

- `strict: true` se pouziva pri buildu prikazem `mkdocs build --strict`,
- verze Pythonu je urcena souborem `.python-version`,
- `use_directory_urls` zustava ve vychozim rezimu MkDocs,
- `Material for MkDocs`,
- `pymdownx.superfences` pro Mermaid.

## 13. AI / Codex pravidla

Pri praci na teto ucebnici plati:

- nejdrive analyzovat SVP a existujici stav repozitare,
- drzet schvalenou osnovu 10 kapitol,
- drzet jednotny ton napric kapitolami,
- nevkladat do publikovane casti interni autorske poznamky,
- nerozsirovat osnovu bez duvodu,
- pri vetsi zmene osnovy nejdrive navrhnout upravu v chatu.

| Dulezita zkusenost | U ucebnic je konzistence dulezitejsi nez kreativni vylepsovani kazde kapitoly jinym stylem. |
| --- | --- |

## 14. Definition of Done

Kapitola nebo vetsi blok prace je hotovy tehdy, kdyz:

- odpovida obsahovemu cili,
- pokryva prislusne casti SVP,
- drzi se stejne struktury jako zbytek knihy,
- pouziva spravny ton a terminologii,
- ma dostatecne cleneni, spacing a vizualni prehlednost,
- pripadne diagramy nebo tabulky skutecne pomahaji vykladu,
- build `mkdocs build --strict` projde bez chyby,
- zmena je zarazena do navigace.

## 15. Shrnutí hlavního principu

Tato kniha stoji na jednoduche myslence:

**Zak se nema ucit izolovane bloky nebo prikazy, ale chapat, jak navrhnout postup, overit jej programem a zlepsovat podle vysledku testovani.**

Proto ma ucebnice vest od:

- jasneho popisu problemu,
- pres navrh algoritmu,
- k programu pro Micro:bit,
- k testovani, ladeni a projektu,
- a nakonec ke schopnosti vlastni reseni vysvetlit a obhajit.
