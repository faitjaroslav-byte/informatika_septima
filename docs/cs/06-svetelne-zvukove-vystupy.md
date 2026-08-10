# Kapitola 6 - Světelné a zvukové výstupy

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 8 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák navrhne a použije světelné a zvukové výstupy tak, aby program srozumitelně oznamoval stav, varování nebo výsledek.
</div>

## Co se naučíš

- rozlišit stavový, potvrzovací, varovný a výsledkový výstup,
- zobrazit ikonu, text, číslo a jednoduchou animaci,
- navrhnout vlastní symbol pro LED matici,
- použít zvuk jako informaci, ne jen jako ozdobu,
- zvolit přiměřenou délku textu a rychlost reakce,
- ověřit, zda uživatel výstupu rozumí.

## Proč to potřebujeme

Program může uvnitř pracovat správně, ale uživatel to nemusí poznat. Výstup je způsob, jakým program sděluje, co se stalo. U Micro:bitu je to zvlášť důležité, protože displej je malý a informace musí být krátká, čitelná a jednoznačná.

!!! info "Důležitá myšlenka"
    Výstup není dekorace. Je to součást komunikace mezi programem a člověkem.

## 1. Typy výstupů

Než vybereš konkrétní ikonu nebo tón, rozmysli si, jakou roli má výstup mít.

| Typ výstupu | Co sděluje | Příklad |
| --- | --- | --- |
| Stavový | Co právě platí. | Je aktivní režim měření. |
| Potvrzovací | Program přijal vstup. | Tlačítko bylo stisknuto. |
| Varovný | Něco vyžaduje pozornost. | Teplota překročila hranici. |
| Výsledkový | Program oznamuje výsledek. | Zobrazení skóre nebo naměřené hodnoty. |
| Navigační | Uživatel má udělat další krok. | Stiskni A pro pokračování. |

!!! tip "Ptej se jako uživatel"
    Když se na program podíváš poprvé, poznáš, co po tobě chce? Pokud ne, výstup potřebuje zpřesnit.

## 2. LED matice

LED matice Micro:bitu má 5 x 5 bodů. Je malá, ale stačí na ikony, písmena, jednoduchá čísla a krátké animace.

| Výstup na LED matici | Kdy se hodí | Omezení |
| --- | --- | --- |
| Ikona | Rychlé sdělení stavu. | Musí být pochopitelná bez vysvětlování. |
| Text | Krátká zpráva. | Delší text se posouvá pomalu. |
| Číslo | Naměřená hodnota, skóre, odpočet. | Víceciferné číslo může být hůř čitelné. |
| Vlastní obrázek | Specifický stav programu. | Příliš detailní symbol se ztratí. |
| Animace | Průběh nebo změna v čase. | Příliš rychlá animace je nečitelná. |

## 3. Návrh vlastního symbolu

Při návrhu symbolu mysli na to, že máš jen 25 bodů. Dobrý symbol bývá jednoduchý.

Příklad symbolu pro „pozor“:

```text
. # # # .
. # . # .
. # . # .
. . . . .
. # . # .
```

Znak `#` znamená rozsvícenou LED, tečka zhasnutou LED.

!!! warning "Pozor na příliš složité obrázky"
    Pokud symbol potřebuje vysvětlení delší než jedna věta, pravděpodobně není pro LED matici dost čitelný.

## 4. Text jako výstup

Text je užitečný, když ikona nestačí. Na Micro:bitu by měl být krátký.

| Zpráva | Hodnocení | Proč |
| --- | --- | --- |
| `OK` | Vhodná | Krátká a jasná. |
| `POZOR` | Vhodná | Srozumitelná, ale už se posouvá. |
| `TEPLOTA JE PRILIS VYSOKA` | Nevhodná pro rychlou reakci | Dlouho se čte. |
| `A?` | Vhodná v menu | Krátká výzva ke stisku A. |

Text se hodí například při startu programu, zobrazení výsledku nebo krátké nápovědě. Pro okamžité upozornění bývá lepší ikona nebo zvuk.

## 5. Zvukový výstup

Zvuk upoutá pozornost i tehdy, když se uživatel nedívá na LED matici. Proto je silný, ale musí se používat rozumně.

| Zvuk | Kdy se hodí |
| --- | --- |
| Krátké pípnutí | Potvrzení stisku tlačítka. |
| Dvojí pípnutí | Chyba nebo odmítnutí akce. |
| Krátká melodie | Dokončení úkolu nebo výsledek. |
| Opakovaný tón | Varování, které má uživatel nepřehlédnout. |

!!! warning "Zvuk může rušit"
    Ve třídě je lepší používat krátké signály a domluvit se, kdy bude zvuk zapnutý. Program má informovat, ne obtěžovat okolí.

## 6. Kombinace světla a zvuku

Někdy je nejlepší spojit více výstupů. Například varování může zobrazit ikonu a zároveň krátce pípnout.

```mermaid
flowchart TD
    start([Start])
    input[Získej hodnotu]
    decision{Je hodnota mimo limit?}
    warning[Zobraz varování a přehraj tón]
    ok[Zobraz OK]
    end_node([Konec])

    start --> input --> decision
    decision -- ANO --> warning --> end_node
    decision -- NE --> ok --> end_node
```

Kombinace má smysl tehdy, když každá část nese užitečnou informaci. Pokud ikona i zvuk říkají totéž, stačí často jeden z nich.

## 7. Čitelnost výstupu

Výstup je potřeba otestovat stejně jako podmínku nebo cyklus.

| Otázka | Proč je důležitá |
| --- | --- |
| Pozná uživatel význam ikony? | Jinak program sice reaguje, ale nesděluje nic jasného. |
| Není text příliš dlouhý? | Dlouhý text zpomaluje práci s programem. |
| Není animace příliš rychlá? | Uživatel ji nestihne přečíst. |
| Není zvuk příliš častý? | Program může být nepříjemný při používání. |
| Funguje výstup i bez vysvětlení autora? | Program by měl být srozumitelný i pro jiného člověka. |

!!! tip "Test se spolužákem"
    Ukaž program někomu, kdo nezná tvůj návrh. Pokud správně odhadne význam výstupu, navrhl jsi ho dobře.

## 8. Ukázkový návrh: signalizace režimu

Zadání: Micro:bit má mít dva režimy. Po stisku A se zapne režim měření, po stisku B se vypne.

| Situace | Výstup |
| --- | --- |
| Program se spustí. | Zobraz `OFF`. |
| Uživatel stiskne A. | Zobraz `ON` a krátce pípni. |
| Uživatel stiskne B. | Zobraz `OFF`. |
| Program naměří hodnotu mimo limit. | Zobraz vykřičník a přehraj varovný tón. |

Před programováním je jasné, co každý výstup znamená. Díky tomu půjde program lépe testovat.

## Praktický úkol

Vytvoř signalizační program.

Požadavky:

1. po startu zobrazí stav `OK`,
2. po stisku tlačítka A zobrazí varovnou ikonu,
3. po stisku tlačítka B zobrazí krátkou zprávu,
4. při vybrané události přehraje krátký zvuk,
5. výstupy budou popsány v tabulce.

Rozšiřující varianta: Navrhni vlastní sadu ikon pro tři stavy programu a nech spolužáka určit, co znamenají.

## Zkus změnit

- Nahraď dlouhý text krátkou ikonou.
- Přidej potvrzovací zvuk po stisku tlačítka.
- Změň rychlost animace a porovnej čitelnost.
- Navrhni dvě varianty varování: tiché a hlasité.
- Otestuj, zda symbol dává smysl i bez slovního vysvětlení.

## Časté chyby

!!! warning "Častá chyba: Výstup je efektní, ale nejasný"
    **Proč vznikne:** Autor se soustředí na vzhled nebo zvuk, ne na sdělení.

    **Oprava:** Ke každému výstupu napiš, jakou informaci má předat uživateli.

!!! warning "Častá chyba: Dlouhý text zpomaluje program"
    **Proč vznikne:** Na LED matici se text postupně posouvá.

    **Oprava:** Použij krátkou zkratku, číslo nebo ikonu.

!!! warning "Častá chyba: Zvuk se opakuje pořád"
    **Proč vznikne:** Zvuk vložíme do části programu, která běží stále dokola.

    **Oprava:** Ujasni si, zda má zvuk zaznít jednou při události, nebo opakovaně jako varování.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| LED matice | Displej Micro:bitu s 25 body. |
| Ikona | Krátký obrazový výstup. |
| Animace | Několik obrazů zobrazených za sebou. |
| Stavový výstup | Informace o aktuálním režimu programu. |
| Varovný výstup | Upozornění na problém nebo překročení hranice. |
| Zvukový výstup | Informace předaná tónem nebo melodií. |

## Co už umím

- [ ] umím navrhnout ikonu pro LED matici,
- [ ] umím rozhodnout, kdy použít text a kdy ikonu,
- [ ] umím použít zvuk jako potvrzení nebo varování,
- [ ] umím popsat význam výstupů v tabulce,
- [ ] umím otestovat, zda je výstup srozumitelný.

## Návaznost na ŠVP

- Ovládá světelné a zvukové výstupy.
- Grafické výstupy.
- Zvukové výstupy.

## Shrnutí

!!! success "Zapamatuj si"
    Výstup programu má uživateli pomoci pochopit, co se děje. U Micro:bitu proto volíme krátké texty, jednoduché ikony, přiměřené animace a zvuky, které mají jasný účel.
