# Kapitola 2 - Zápis algoritmu

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 6 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák zapíše stejný algoritmus přirozeným jazykem, seznamem kroků, diagramem a jednoduchým pseudokódem a posoudí, který zápis je pro danou situaci nejvhodnější.
</div>

## Co se naučíš

- zapisovat postup přirozeným jazykem,
- zpřesnit volný popis do očíslovaného seznamu kroků,
- číst a vytvářet jednoduchý vývojový diagram,
- zapisovat algoritmus jednoduchým pseudokódem,
- převádět stejný postup mezi různými zápisy,
- hodnotit zápis podle přehlednosti, srozumitelnosti a jednoznačnosti.

## Proč to potřebujeme

Stejný algoritmus lze zapsat více způsoby. Když si povídáme ve dvojici, často stačí věty. Když chceme najít chybu v rozhodování, pomůže diagram. Když se blížíme k programu, hodí se pseudokód nebo blokový zápis.

!!! info "Důležitá myšlenka"
    Zápis algoritmu není jen forma. Dobrý zápis pomáhá myslet přesněji a odhalit chyby dřív, než začneme programovat.

## 1. Přirozený jazyk

Přirozený jazyk je běžná čeština. Hodí se pro první vysvětlení úlohy člověku.

### Ukázka

Micro:bit má fungovat jako jednoduchá reakční hra. Po startu počká náhodně dlouhou dobu, zobrazí symbol a hráč musí co nejrychleji stisknout tlačítko A.

Tento popis je srozumitelný, ale pro programování ještě není dost přesný. Nevíme například, jak dlouho se má čekat, jaký symbol se zobrazí ani co se stane při stisku tlačítka.

!!! warning "Pozor"
    Přirozený jazyk je dobrý začátek, ale často obsahuje zkratky, domněnky a nevyřčená pravidla.

## 2. Seznam kroků

Seznam kroků už nutí autora řadit postup za sebe. Každý krok by měl být krátký a proveditelný.

### Ukázka

1. Po spuštění zobraz text „Připrav se“.
2. Počkej náhodně 2 až 5 sekund.
3. Zobraz symbol srdce.
4. Začni měřit čas.
5. Po stisku tlačítka A zastav měření.
6. Zobraz naměřený čas.

Tento zápis je přesnější než odstavec. Stále ale není ideální pro větvení, opakování nebo složitější rozhodování.

## 3. Vývojový diagram

Vývojový diagram ukazuje průběh algoritmu pomocí tvarů a šipek. Díky tomu vidíme, kudy program pokračuje při různých rozhodnutích.

| Symbol | Význam | Příklad |
| --- | --- | --- |
| Zaoblený obdélník | Začátek nebo konec | Start, Konec |
| Obdélník | Běžný krok | Změř teplotu |
| Kosočtverec | Rozhodnutí | Je tlačítko A stisknuté? |
| Šipka | Směr postupu | Přechod na další krok |

### Ukázka: reakce na teplotu

```mermaid
flowchart TD
    start([Start])
    measure[Změř teplotu]
    decision{Je teplota větší než 25 C?}
    hot[Zobraz varování]
    normal[Zobraz OK]
    end_node([Konec])

    start --> measure --> decision
    decision -- ANO --> hot --> end_node
    decision -- NE --> normal --> end_node
```

!!! tip "Diagram čti nahlas"
    Když diagram nejde přečíst jako jednoduchý příběh, bývá v něm krok navíc, chybějící větev nebo nejasná podmínka.

## 4. Pseudokód

Pseudokód je zápis mezi češtinou a programem. Není vázaný na přesnou syntaxi konkrétního jazyka, ale už používá programátorské konstrukce.

```text
teplota = změř_teplotu()

pokud teplota > 25:
    zobraz("!")
jinak:
    zobraz("OK")
```

| Část pseudokódu | Význam |
| --- | --- |
| `teplota = změř_teplotu()` | získáme vstup a uložíme jej pod názvem `teplota` |
| `pokud teplota > 25` | rozhodnutí podle podmínky |
| odsazené řádky | kroky, které patří do dané větve |
| `jinak` | větev pro všechny ostatní případy |

Pseudokód nemusí být spustitelný. Má být čitelný a dost přesný na to, aby se podle něj dal vytvořit program.

## 5. Stejný algoritmus čtyřikrát

Podívejme se na stejnou úlohu: Micro:bit má po stisku tlačítka A zobrazit usmívající se ikonu, jinak čeká.

| Zápis | Podoba |
| --- | --- |
| Přirozený jazyk | Když hráč stiskne tlačítko A, Micro:bit se usměje. |
| Seznam kroků | 1. Čekej na stisk tlačítka A. 2. Po stisku zobraz úsměv. |
| Diagram | Start -> čekání na tlačítko -> rozhodnutí -> úsměv. |
| Pseudokód | `pokud je_stisknuto_A: zobraz_usměv()` |

Každý zápis se hodí v jiné situaci. Při vysvětlování spolužákovi může stačit přirozený jazyk. Při hledání chyby v rozhodování bude lepší diagram.

## 6. Jak poznat dobrý zápis

| Kritérium | Otázka |
| --- | --- |
| Přehlednost | Dá se rychle poznat, kde postup začíná a končí? |
| Srozumitelnost | Pochopí zápis i někdo jiný než autor? |
| Jednoznačnost | Je jasné, co přesně se má stát v každém kroku? |
| Úplnost | Nechybí vstup, výstup nebo některá větev rozhodnutí? |
| Přiměřenost | Není zápis zbytečně složitý pro jednoduchou úlohu? |

!!! warning "Častý omyl"
    Delší zápis nemusí být lepší. Dobrý zápis je tak podrobný, aby byl jednoznačný, ale ne tak přeplněný, aby se v něm ztratila hlavní myšlenka.

## Praktický úkol

Vezmi algoritmus z první kapitoly a přepiš jej čtyřmi způsoby:

1. krátký odstavec přirozeným jazykem,
2. očíslovaný seznam kroků,
3. vývojový diagram,
4. pseudokód.

Potom odpověz:

- Ve kterém zápisu se nejlépe kontroluje pořadí kroků?
- Ve kterém zápisu jsou nejlépe vidět větve rozhodnutí?
- Který zápis bys použil před programováním v MakeCode?

## Pracovní listy

- [Pracovní list 1 – Procesní a vývojové diagramy](../pracovni-listy/01-procesni-a-vyvojove-diagramy.md)
- [Pracovní list 2 – Swimlane diagram školního turnaje](../pracovni-listy/02-swimlane-skolni-turnaj.md)
- [Pracovní list 3 – Swimlane diagram výpůjčky techniky](../pracovni-listy/03-swimlane-vypujcka-techniky.md)
- [Pracovní list 4 – Swimlane diagram studentské burzy](../pracovni-listy/04-swimlane-studentska-burza.md)

## Zkus změnit

- Do teplotního algoritmu přidej třetí stav: „příliš chladno“.
- Přepiš diagram zpět do očíslovaného seznamu kroků.
- Vyměň podmínku `teplota > 25` za podmínku podle světla.

## Časté chyby

!!! warning "Častá chyba: V diagramu chybí větev NE"
    **Proč vznikne:** Soustředíme se jen na případ, kdy podmínka platí.

    **Oprava:** U každého rozhodnutí zkontroluj, co se stane při odpovědi ANO i NE.

!!! warning "Častá chyba: Jeden krok obsahuje několik akcí"
    **Proč vznikne:** V běžné řeči spojíme více činností do jedné věty.

    **Oprava:** Rozděl krok na menší části, například „změř hodnotu“, „porovnej hodnotu“, „zobraz výsledek“.

!!! warning "Častá chyba: Pseudokód je příliš blízko konkrétnímu programu"
    **Proč vznikne:** Autor začne řešit názvy bloků nebo přesnou syntaxi.

    **Oprava:** Pseudokód má popsat logiku. Přesné bloky vybereme až při programování.

## Tahák

| Zápis | Kdy se hodí | Slabina |
| --- | --- | --- |
| Přirozený jazyk | První vysvětlení problému. | Může být nejednoznačný. |
| Seznam kroků | Krátký postup za sebou. | Hůř ukazuje větvení. |
| Diagram | Rozhodování a opakování. | U velkých úloh může být nepřehledný. |
| Pseudokód | Příprava na program. | Není sám o sobě spustitelný. |

## Co už umím

- [ ] umím zapsat postup přirozeným jazykem,
- [ ] umím zpřesnit postup do seznamu kroků,
- [ ] umím číst jednoduchý vývojový diagram,
- [ ] umím zapsat jednoduchý pseudokód,
- [ ] umím převést jeden zápis algoritmu do jiného,
- [ ] umím posoudit, který zápis je pro danou úlohu nejvhodnější.

## Shrnutí

!!! success "Zapamatuj si"
    Různé zápisy algoritmu nejsou soupeři. Jsou to různé nástroje pro přemýšlení. Přirozený jazyk pomůže začít, seznam kroků zpřesní pořadí, diagram ukáže rozhodování a pseudokód připraví cestu k programu.
