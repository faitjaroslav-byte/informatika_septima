# Kapitola 8 - Proměnné, senzory a data

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 8 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák použije proměnné k uchování a zpracování dat ze senzoru a vysvětlí, jak se hodnota proměnné mění během programu.
</div>

## Co se naučíš

- vysvětlit, k čemu slouží proměnná,
- vytvořit proměnnou pro stav programu nebo naměřenou hodnotu,
- uložit hodnotu ze senzoru do proměnné,
- aktualizovat proměnnou v průběhu programu,
- použít proměnnou v podmínce,
- rozlišit aktuální hodnotu, nejvyšší hodnotu a počítadlo,
- navrhnout jednoduché zpracování dat z okolí.

## Proč to potřebujeme

V předchozí kapitole program reagoval na vstupy. Teď potřebujeme, aby si něco pamatoval. Bez proměnných by Micro:bit nedokázal uchovat zvolený režim, počítat body, zapamatovat poslední měření ani porovnat novou hodnotu s předchozí.

!!! info "Důležitá myšlenka"
    Proměnná je pojmenované místo pro hodnotu. Hodnota se může během programu měnit, ale název proměnné zůstává stejný.

## 1. Proměnná jako paměť programu

Představ si program, který počítá stisky tlačítka A. Pokaždé, když uživatel stiskne A, má se počet zvýšit o 1. Program si proto musí pamatovat aktuální počet.

```text
počet = 0

při stisku tlačítka A:
    počet = počet + 1
    zobraz počet
```

| Část | Význam |
| --- | --- |
| `počet = 0` | počáteční hodnota proměnné |
| `počet = počet + 1` | zvýšení hodnoty o 1 |
| `zobraz počet` | výstup aktuální hodnoty |

!!! warning "Pozor na význam rovnítka"
    V algoritmu a programování rovnítko často znamená „ulož novou hodnotu“. Zápis `počet = počet + 1` tedy není matematická rovnice, ale aktualizace hodnoty.

## 2. Dobré názvy proměnných

Název proměnné má pomáhat čtení programu. Když se proměnná jmenuje `x`, nevíme skoro nic. Když se jmenuje `teplota`, `body` nebo `rezim`, je záměr jasnější.

| Dobré názvy | Horší názvy | Proč |
| --- | --- | --- |
| `teplota` | `t` | Celý název je srozumitelnější. |
| `pocet_stisku` | `ps` | Je jasné, co se počítá. |
| `rezim_mereni` | `r` | Název připomíná stav programu. |
| `nejvyssi_teplota` | `max` | Je zřejmé, jaká hodnota se ukládá. |

V blocích MakeCode se názvy proměnných mohou psát s diakritikou i bez ní podle domluvy ve třídě. Důležité je, aby byly čitelné a jednotné.

## 3. Hodnota ze senzoru v proměnné

Senzor dává programu vstup. Když hodnotu uložíme do proměnné, můžeme ji zobrazit, porovnat nebo použít později.

### Ukázka: měření teploty

```text
stále opakuj:
    teplota = změř teplotu
    zobraz teplota
```

Tento program stále měří teplotu a zobrazuje aktuální hodnotu. Proměnná `teplota` se mění při každém opakování.

```mermaid
flowchart TD
    start([Start])
    loop[Stále opakuj]
    measure[Změř teplotu]
    store[Ulož do proměnné teplota]
    show[Zobraz hodnotu]

    start --> loop --> measure --> store --> show --> loop
```

## 4. Proměnná v podmínce

Uloženou hodnotu můžeme použít při rozhodování.

```text
stále opakuj:
    teplota = změř teplotu

    pokud teplota > 25:
        zobraz "!"
    jinak:
        zobraz "OK"
```

| Krok | Co se stane |
| --- | --- |
| Změření | Micro:bit získá aktuální hodnotu. |
| Uložení | Hodnota se uloží do proměnné `teplota`. |
| Porovnání | Program zjistí, zda je hodnota větší než 25. |
| Výstup | Podle výsledku zobrazí varování nebo OK. |

!!! tip "Proč hodnotu ukládat"
    U krátkého programu by šlo senzor číst přímo v podmínce. Proměnná ale zpřehlední návrh a dovolí stejnou hodnotu použít vícekrát.

## 5. Počítadlo

Počítadlo je proměnná, která se postupně zvyšuje nebo snižuje. Hodí se pro body, počet pokusů, počet stisků nebo odpočet.

### Ukázka: počet stisků

```text
při startu:
    pocet_stisku = 0

při stisku tlačítka A:
    pocet_stisku = pocet_stisku + 1
    zobraz pocet_stisku
```

| Situace | Hodnota proměnné |
| --- | --- |
| Po startu | 0 |
| Po prvním stisku A | 1 |
| Po druhém stisku A | 2 |
| Po třetím stisku A | 3 |

## 6. Stav programu

Proměnná nemusí uchovávat jen číslo ze senzoru. Může si pamatovat i stav programu.

Příklad:

```text
při startu:
    mereni_zapnuto = ne

při stisku tlačítka A:
    mereni_zapnuto = ano

při stisku tlačítka B:
    mereni_zapnuto = ne

stále opakuj:
    pokud mereni_zapnuto:
        zobraz naměřenou hodnotu
```

Tady proměnná `mereni_zapnuto` říká, zda se program nachází v režimu měření.

!!! info "Stav programu"
    Stav je informace o tom, v jakém režimu nebo fázi se program právě nachází.

## 7. Nejvyšší a poslední hodnota

Proměnná může uchovat poslední naměřenou hodnotu, ale také nejlepší, nejvyšší nebo nejnižší hodnotu.

### Ukázka: nejvyšší teplota

```text
při startu:
    nejvyssi_teplota = změř teplotu

stále opakuj:
    teplota = změř teplotu

    pokud teplota > nejvyssi_teplota:
        nejvyssi_teplota = teplota

    zobraz nejvyssi_teplota
```

Program porovnává aktuální teplotu s dosud nejvyšší uloženou hodnotou. Pokud najde novou vyšší hodnotu, uloží ji.

## 8. Data ze senzorů

Micro:bit může pracovat s různými daty z okolního světa.

| Senzor / vstup | Typická hodnota | Příklad zpracování |
| --- | --- | --- |
| Teplota | Číslo ve stupních Celsia. | Porovnání s hranicí. |
| Osvětlení | Číselná úroveň světla. | Rozlišení tmy a světla. |
| Kompas / azimut | Směr ve stupních. | Určení orientace. |
| Magnetické pole | Číselná intenzita. | Detekce změny v okolí. |
| Akcelerometr | Pohyb nebo náklon. | Rozpoznání gesta. |

Než data použiješ v rozhodování, je dobré zjistit, jakých hodnot běžně nabývají.

## Praktický úkol

Vytvoř měřicí program s proměnnou.

Požadavky:

1. program průběžně měří vybranou hodnotu,
2. aktuální hodnotu ukládá do proměnné,
3. hodnotu porovnává s hranicí,
4. podle výsledku zobrazí `OK` nebo varování,
5. tlačítko A zobrazí poslední naměřenou hodnotu,
6. tlačítko B vynuluje nebo nastaví počítadlo / stav.

Rozšiřující varianta: Ukládej nejvyšší naměřenou hodnotu a zobraz ji po stisku A+B.

## Zkus změnit

- Změň název proměnné tak, aby byl srozumitelnější.
- Přidej počítadlo překročení hranice.
- Uprav program tak, aby zobrazil poslední i nejvyšší hodnotu.
- Nahraď teplotu úrovní světla.
- Přidej stav `mereni_zapnuto`, který ovládají tlačítka A a B.

## Časté chyby

!!! warning "Častá chyba: Proměnná není nastavena při startu"
    **Proč vznikne:** Program proměnnou použije dříve, než jí dá počáteční hodnotu.

    **Oprava:** Každou důležitou proměnnou nastav v části `při startu`.

!!! warning "Častá chyba: Hodnota se neaktualizuje"
    **Proč vznikne:** Senzor změříme jednou a potom pořád používáme starou hodnotu.

    **Oprava:** Pokud chceš aktuální hodnotu, měř a ukládej ji v cyklu.

!!! warning "Častá chyba: Nejasný název proměnné"
    **Proč vznikne:** Použijeme příliš krátký nebo náhodný název.

    **Oprava:** Název proměnné má říkat, co hodnota znamená.

!!! warning "Častá chyba: Přepisujeme hodnotu, kterou jsme chtěli zachovat"
    **Proč vznikne:** Stejnou proměnnou použijeme pro aktuální i nejvyšší hodnotu.

    **Oprava:** Pro různé významy použij různé proměnné, například `teplota` a `nejvyssi_teplota`.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| Proměnná | Pojmenované místo pro hodnotu. |
| Přiřazení | Uložení nové hodnoty do proměnné. |
| Aktualizace | Změna hodnoty proměnné během programu. |
| Počítadlo | Proměnná, která se postupně zvyšuje nebo snižuje. |
| Stav programu | Informace o aktuálním režimu programu. |
| Aktuální hodnota | Poslední hodnota získaná ze senzoru. |
| Nejvyšší hodnota | Největší hodnota nalezená během měření. |

## Co už umím

- [ ] umím vysvětlit, k čemu slouží proměnná,
- [ ] umím nastavit počáteční hodnotu proměnné,
- [ ] umím uložit hodnotu ze senzoru,
- [ ] umím použít proměnnou v podmínce,
- [ ] umím vytvořit počítadlo,
- [ ] umím použít proměnnou pro stav programu,
- [ ] umím rozlišit aktuální a nejvyšší hodnotu.

## Návaznost na ŠVP

- Použije proměnné pro uchování a zpracování dat ze senzoru.
- Teplota, osvětlení, magnetické pole, azimut.
- Vyřeší problém programem zpracovávajícím data ze senzoru k výstupům.

## Shrnutí

!!! success "Zapamatuj si"
    Proměnné dávají programu paměť. U Micro:bitu je používáme pro hodnoty ze senzorů, počítadla, režimy programu i porovnání aktuálních a uložených hodnot.
