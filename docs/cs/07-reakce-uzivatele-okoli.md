# Kapitola 7 - Reakce na uživatele a okolí

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 8 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák vytvoří program, který reaguje na podněty od uživatele nebo okolního prostředí, a vysvětlí rozdíl mezi událostí a průběžně sledovanou hodnotou.
</div>

## Co se naučíš

- rozlišit událost a průběžně sledovanou hodnotu,
- navrhnout reakci na tlačítka A, B a A+B,
- použít gesto jako vstup programu,
- sledovat hodnotu z okolního prostředí,
- spojit vstup, podmínku a výstup do jednoho algoritmu,
- rozhodnout, kdy použít událost a kdy cyklus,
- otestovat program v běžných i hraničních situacích.

## Proč to potřebujeme

Micro:bit není jen malý displej. Má tlačítka, senzory a umí reagovat na okolí. Díky tomu můžeme vytvářet programy, které se nechovají pořád stejně, ale odpovídají na to, co dělá uživatel nebo co se děje kolem desky.

!!! info "Důležitá myšlenka"
    Událost se stane v určitém okamžiku. Hodnota z okolí se může měnit pořád. Podle toho volíme jiný návrh programu.

## 1. Událost

Událost je něco, co nastane v konkrétní chvíli. Program na ni čeká a ve chvíli, kdy nastane, spustí odpovídající část.

| Událost | Příklad reakce |
| --- | --- |
| Stisk tlačítka A | Zobraz další možnost. |
| Stisk tlačítka B | Vrať se zpět. |
| Současný stisk A+B | Potvrď volbu. |
| Zatřesení | Vyber náhodnou hodnotu. |
| Naklonění | Změň směr ukazatele. |

Událost se hodí tehdy, když nás zajímá konkrétní akce uživatele.

### Pseudokód

```text
při stisku tlačítka A:
    zobraz další možnost

při stisku tlačítka B:
    zobraz předchozí možnost
```

## 2. Průběžně sledovaná hodnota

Některé vstupy nejsou jednorázové. Teplota, světlo nebo směr se mohou měnit stále. Program je proto musí pravidelně číst.

| Hodnota | Co se může měnit | Příklad reakce |
| --- | --- | --- |
| Teplota | Naměřené stupně. | Při překročení hranice zobraz varování. |
| Světlo | Úroveň osvětlení. | Ve tmě zapni noční režim. |
| Azimut | Směr natočení. | Zobraz orientační šipku. |
| Náklon | Poloha desky. | Změň hodnotu podle směru náklonu. |

Průběžné sledování obvykle patří do cyklu `stále opakuj`.

```text
stále opakuj:
    změř úroveň světla
    pokud je světlo menší než hranice:
        zobraz měsíc
    jinak:
        zhasni displej
```

## 3. Událost, nebo cyklus?

| Situace | Vhodnější návrh | Proč |
| --- | --- | --- |
| Uživatel stiskne tlačítko pro potvrzení. | Událost | Stisk nastane v konkrétní chvíli. |
| Program má stále sledovat teplotu. | Cyklus | Hodnota se může měnit průběžně. |
| Po zatřesení se má vybrat náhodná možnost. | Událost | Reakce patří ke konkrétnímu gestu. |
| Program má ukazovat, zda je světlo nebo tma. | Cyklus | Stav okolí je potřeba opakovaně měřit. |

!!! warning "Častá záměna"
    Když dáš průběžné měření jen do události, program změnu okolí nepozná, dokud se událost znovu nestane.

## 4. Schéma reakce na vstup

```mermaid
flowchart TD
    start([Start])
    wait[Čekej na vstup nebo měř hodnotu]
    decision{Splněna podmínka?}
    action[Proveď reakci]
    no_action[Nedělej nic nebo zobraz běžný stav]
    repeat[Pokračuj]

    start --> wait --> decision
    decision -- ANO --> action --> repeat
    decision -- NE --> no_action --> repeat
    repeat --> wait
```

Toto schéma může představovat událost i průběžné měření. Rozdíl je v tom, co znamená krok „čekej na vstup nebo měř hodnotu“.

## 5. Ukázkový návrh: jednoduché menu

Zadání: Micro:bit má umožnit volbu mezi dvěma režimy.

- Tlačítko A zobrazí režim `M1`.
- Tlačítko B zobrazí režim `M2`.
- Tlačítka A+B potvrdí zvolený režim.

### Návrh

| Vstup | Reakce |
| --- | --- |
| Stisk A | Zobraz `M1`. |
| Stisk B | Zobraz `M2`. |
| Stisk A+B | Zobraz fajfku jako potvrzení. |

Tady stačí události. Program nemusí stále měřit žádnou hodnotu z okolí.

## 6. Ukázkový návrh: automatická reakce na světlo

Zadání: Micro:bit má ve tmě zobrazit ikonu a na světle zhasnout displej.

### Návrh

| Část | Popis |
| --- | --- |
| Vstup | Úroveň světla. |
| Podmínka | Je úroveň světla menší než zvolená hranice? |
| Výstup při ANO | Zobraz ikonu. |
| Výstup při NE | Zhasni displej. |
| Opakování | Měř stále dokola. |

Tady je vhodnější cyklus, protože okolní světlo se může měnit bez stisku tlačítka.

## 7. Hranice citlivosti

U senzorů často pracujeme s hranicí. Například hodnotu světla rozdělíme na „tma“ a „světlo“. Hranice ale nemusí být správná hned napoprvé.

| Hranice | Možný problém |
| --- | --- |
| Příliš nízká | Program skoro nikdy nerozpozná tmu. |
| Příliš vysoká | Program hlásí tmu i v běžném světle. |
| Bez otestování | Nevíme, jak se program bude chovat ve třídě. |

!!! tip "Nejdřív měř, potom rozhoduj"
    U senzorů je dobré nejdřív zobrazit naměřené hodnoty a teprve potom zvolit hranici pro podmínku.

## 8. Předvídatelné chování

Program by měl reagovat tak, aby uživatel nebyl překvapený. To neznamená, že nemůže používat náhodu, ale pravidla musí být jasná.

| Otázka | Příklad odpovědi |
| --- | --- |
| Co se stane po startu? | Zobrazí se výchozí stav. |
| Co se stane při stisku A? | Program přejde na další volbu. |
| Co se stane, když uživatel nedělá nic? | Program čeká nebo sleduje okolí. |
| Co se stane při rychlém opakování vstupu? | Program reaguje stejně jako při jednotlivém stisku. |
| Co se stane při krajní hodnotě senzoru? | Program použije předem určenou větev. |

## Praktický úkol

Vytvoř program „režim dne a noci“.

Požadavky:

1. po startu zobrazí krátký úvodní stav,
2. tlačítko A zapne sledování světla,
3. tlačítko B sledování vypne,
4. při nízké úrovni světla zobrazí ikonu,
5. při dostatečném světle displej zhasne nebo zobrazí `OK`,
6. program má testovací tabulku se vstupy a očekávanými výstupy.

Rozšiřující varianta: Přidej potvrzovací zvuk při zapnutí a vypnutí sledování.

## Zkus změnit

- Změň hranici pro rozpoznání tmy a sleduj rozdíl.
- Přidej reakci na současný stisk A+B.
- Nahraď vstup světla teplotou.
- Přidej krátký text, který vysvětlí aktuální režim.
- Uprav program tak, aby se po zatřesení vrátil do výchozího stavu.

## Časté chyby

!!! warning "Častá chyba: Senzor čteme jen jednou"
    **Proč vznikne:** Hodnotu změříme při startu a potom už ji neaktualizujeme.

    **Oprava:** Průběžně sledovanou hodnotu čti v cyklu.

!!! warning "Častá chyba: Program reaguje bez potvrzení"
    **Proč vznikne:** Uživatel stiskne tlačítko, ale na displeji se nic nezmění.

    **Oprava:** Po důležité události zobraz krátké potvrzení nebo přehraj signál.

!!! warning "Častá chyba: Hranice senzoru je zvolená od oka"
    **Proč vznikne:** Autor nezná běžné hodnoty ve třídě nebo doma.

    **Oprava:** Nejprve hodnoty zobraz a hranici nastav podle pozorování.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| Událost | Jednorázový podnět, například stisk tlačítka. |
| Průběžná hodnota | Hodnota, kterou je potřeba opakovaně měřit. |
| Gesto | Pohyb desky, který Micro:bit rozpozná. |
| Hranice | Hodnota, podle které program rozděluje situace. |
| Režim | Stav programu, podle kterého se mění chování. |
| Předvídatelnost | Uživatel dokáže odhadnout, co program udělá. |

## Co už umím

- [ ] umím rozlišit událost a průběžné měření,
- [ ] umím navrhnout reakci na tlačítka,
- [ ] umím použít gesto jako vstup,
- [ ] umím navrhnout program reagující na hodnotu z okolí,
- [ ] umím zvolit a otestovat hranici senzoru,
- [ ] umím popsat očekávané chování programu.

## Návaznost na ŠVP

- Reakce na podněty od uživatele.
- Reakce na podněty od okolního prostředí.
- Vytvoří program, který zpracuje informace z okolního světa.

## Shrnutí

!!! success "Zapamatuj si"
    Události používáme pro jednorázové podněty, například tlačítka nebo gesta. Hodnoty z okolí obvykle sledujeme opakovaně v cyklu. Dobrý program má jasně popsané vstupy, reakce a testy.
