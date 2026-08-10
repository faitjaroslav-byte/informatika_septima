# Kapitola 3 - Vstupy, výstupy a podmínky

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 8 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák navrhne algoritmus s jasně popsanými vstupy, výstupy a rozhodováním podle jednoduchých i složených podmínek.
</div>

## Co se naučíš

- rozlišit vstup, zpracování a výstup,
- pojmenovat vstupy programu pro Micro:bit,
- navrhnout výstup, který uživatel pochopí,
- formulovat jednoduchou podmínku,
- spojit více podmínek pomocí „a zároveň“ nebo „nebo“,
- připravit testovací případy včetně hraničních hodnot.

## Proč to potřebujeme

Program reaguje na situace. Někdy rozhoduje podle stisknutého tlačítka, jindy podle teploty, světla, náklonu nebo náhodné hodnoty. Aby se choval správně, musí být jasné, co přesně sleduje a jak má na různé vstupy odpovědět.

!!! info "Důležitá myšlenka"
    Podmínka je otázka, na kterou program odpoví ANO nebo NE. Podle odpovědi vybere další větev postupu.

## 1. Co může být vstup

Vstup je údaj nebo událost, ze které program vychází. U Micro:bitu nemusí jít jen o text nebo číslo. Vstupem může být i gesto, tlačítko nebo hodnota ze senzoru.

| Vstup | Co program zjišťuje | Příklad použití |
| --- | --- | --- |
| Tlačítko A | Bylo stisknuto tlačítko? | Potvrzení volby. |
| Tlačítko B | Bylo stisknuto druhé tlačítko? | Změna režimu. |
| Zatřesení | Pohnul někdo deskou? | Hod kostkou. |
| Teplota | Jaká je naměřená hodnota? | Varování při přehřátí. |
| Úroveň světla | Je v okolí světlo nebo tma? | Noční režim. |
| Kompas / azimut | Kam je deska otočená? | Orientační hra. |

Vstup musí být popsán tak, aby s ním program dokázal pracovat. Věta „když je nepříjemně“ není dobrý vstup. Hodnota „teplota je vyšší než 28 C“ už použitelná je.

## 2. Co může být výstup

Výstup je reakce programu. Nemusí to být jen zobrazený text. U Micro:bitu často používáme LED matici, zvuk, ikonu nebo zprávu pro jinou desku.

| Výstup | Kdy se hodí | Na co si dát pozor |
| --- | --- | --- |
| Ikona | Rychlá informace o stavu. | Musí být jednoznačná. |
| Text | Krátká zpráva nebo naměřená hodnota. | Dlouhý text se na LED matici čte pomalu. |
| Zvuk | Varování nebo potvrzení. | Časté pípání může rušit. |
| Animace | Průběh, čekání, odpočet. | Nemá zastínit hlavní informaci. |
| Rádiová zpráva | Komunikace s druhou deskou. | Obě desky musí používat stejná pravidla. |

!!! tip "Výstup navrhuj pro člověka"
    Program může být technicky správně, ale špatně použitelný. Když uživatel nepozná, co ikona znamená, výstup nesplnil svůj účel.

## 3. Jednoduchá podmínka

Jednoduchá podmínka porovnává jednu věc. Výsledkem je vždy ANO nebo NE.

### Ukázka: teplotní upozornění

```text
pokud teplota > 25:
    zobraz vykřičník
jinak:
    zobraz fajfku
```

| Část | Význam |
| --- | --- |
| `teplota` | vstupní hodnota ze senzoru |
| `> 25` | hranice, podle které se rozhoduje |
| první větev | co se stane, když podmínka platí |
| `jinak` | co se stane ve všech ostatních případech |

## Schéma průběhu

```mermaid
flowchart TD
    start([Start])
    input[Získej vstup]
    decision{Platí podmínka?}
    yes[Proveď větev ANO]
    no[Proveď větev NE]
    end_node([Konec])

    start --> input --> decision
    decision -- ANO --> yes --> end_node
    decision -- NE --> no --> end_node
```

## 4. Hraniční hodnota

Hraniční hodnota je místo, kde se rozhodování láme. Pokud je hranice 25 C, musíme vědět, co se stane při hodnotách 24, 25 a 26.

| Podmínka | Teplota 24 C | Teplota 25 C | Teplota 26 C |
| --- | --- | --- | --- |
| `teplota > 25` | NE | NE | ANO |
| `teplota >= 25` | NE | ANO | ANO |
| `teplota < 25` | ANO | NE | NE |

!!! warning "Častá chyba: nejasná hranice"
    Když řekneš „nad 25 C“, hodnota 25 C tam nepatří. Když řekneš „25 C a více“, hodnota 25 C tam patří.

## 5. Složené podmínky

Někdy nestačí jedna otázka. Program musí rozhodovat podle více údajů najednou.

| Český zápis | Význam | Příklad |
| --- | --- | --- |
| A zároveň B | Musí platit obě části. | Je tma a zároveň je stisknuto tlačítko A. |
| A nebo B | Stačí, aby platila alespoň jedna část. | Je stisknuto tlačítko A nebo B. |
| ne A | Podmínka A neplatí. | Tlačítko A není stisknuté. |

### Ukázka: noční alarm

```text
pokud je_tma a zároveň je_zatřeseno:
    přehraj varovný zvuk
jinak:
    nic nedělej
```

Tento algoritmus nespustí alarm jen proto, že je tma. Nespustí ho ani při zatřesení za světla. Potřebuje obě podmínky současně.

## 6. Rozhodovací tabulka

Složené podmínky se dobře kontrolují tabulkou. U nočního alarmu jsou možné čtyři situace.

| Je tma? | Je zatřeseno? | Alarm? |
| --- | --- | --- |
| NE | NE | NE |
| NE | ANO | NE |
| ANO | NE | NE |
| ANO | ANO | ANO |

Rozhodovací tabulka pomůže hlavně tehdy, když se v programu ztrácíš nebo když chceš vysvětlit své řešení spolužákovi.

## 7. Testovací případy

Testovací případ je konkrétní situace, na které ověřujeme, že algoritmus funguje. Dobrý test nezkouší jen jeden pohodlný vstup.

| Co testovat | Příklad |
| --- | --- |
| Běžný případ | Teplota 22 C zobrazí OK. |
| Varovný případ | Teplota 30 C zobrazí varování. |
| Hraniční případ | Teplota přesně 25 C se chová podle zadání. |
| Nečekaný případ | Senzor vrací nesmyslnou nebo chybějící hodnotu. |

!!! tip "Test před programováním"
    Když si testy napíšeš předem, lépe poznáš, jestli program opravdu řeší zadání, nebo jen náhodou funguje pro jeden případ.

## Praktický úkol

Navrhni algoritmus „chytrý semafor pro chodce“.

Musí obsahovat:

1. vstup od uživatele,
2. alespoň jednu podmínku,
3. dvě různé reakce,
4. zápis formou diagramu,
5. tři testovací případy.

Rozšiřující varianta: Přidej noční režim, ve kterém semafor reaguje jinak než ve dne.

## Zkus změnit

- U teplotního upozornění změň hranici a uprav testovací případy.
- Přidej třetí výstup pro hodnotu přesně na hranici.
- Z jednoduché podmínky vytvoř složenou: například „je tma a zároveň je stisknuto tlačítko“.

## Časté chyby

!!! warning "Častá chyba: Zaměněné ANO a NE"
    **Proč vznikne:** V diagramu vedeme šipky opačně, než říká podmínka.

    **Oprava:** Podmínku přečti nahlas jako otázku a ověř obě větve na konkrétním vstupu.

!!! warning "Častá chyba: Chybí větev pro ostatní případy"
    **Proč vznikne:** Navrhneme jen situaci, kdy podmínka platí.

    **Oprava:** Ke každému `pokud` dopiš, co se má stát jinak, i kdyby to mělo být „nedělej nic“.

!!! warning "Častá chyba: Netestujeme hranici"
    **Proč vznikne:** Vyzkoušíme jen nízkou a vysokou hodnotu.

    **Oprava:** U každého porovnání otestuj hodnotu pod hranicí, na hranici a nad hranicí.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| Vstup | Údaj nebo událost, podle které se program rozhoduje. |
| Výstup | Reakce programu viditelná nebo slyšitelná pro uživatele. |
| Podmínka | Otázka s odpovědí ANO / NE. |
| Větev | Část postupu vykonaná podle výsledku podmínky. |
| Hraniční hodnota | Hodnota, kde se mění výsledek rozhodnutí. |
| Testovací případ | Konkrétní vstup a očekávaný výstup. |

## Co už umím

- [ ] umím pojmenovat vstupy programu,
- [ ] umím navrhnout srozumitelný výstup,
- [ ] umím zapsat jednoduchou podmínku,
- [ ] umím vysvětlit rozdíl mezi `>` a `>=`,
- [ ] umím vytvořit rozhodovací tabulku,
- [ ] umím navrhnout testovací případy.

## Shrnutí

!!! success "Zapamatuj si"
    Podmínka řídí rozhodování programu. Aby program fungoval spolehlivě, musí být jasné, jaké má vstupy, jaké výstupy a co se stane při každé větvi rozhodnutí. Nezapomeň testovat i hraniční hodnoty.
