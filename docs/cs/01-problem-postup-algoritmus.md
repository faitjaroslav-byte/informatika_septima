# Kapitola 1 - Problém, postup a algoritmus

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 6 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák vysvětlí, co je algoritmus, rozpozná jeho vlastnosti a určí, pro jaké vstupy daný postup funguje.
</div>

## Co se naučíš

- rozlišit problém, postup a algoritmus,
- popsat zadání úlohy, vstup, výstup a podmínky řešení,
- poznat základní vlastnosti algoritmu,
- odhalit nejednoznačný, neproveditelný nebo nekonečný postup,
- určit, kdy má smysl řešit problém algoritmicky,
- připravit jednoduchý test, kterým ověříš, že postup funguje.

## Proč to potřebujeme

Než začneme programovat Micro:bit, musíme vědět, co vlastně řešíme. Dobrý program nevzniká tím, že náhodně skládáme bloky za sebe. Vzniká z dobře popsaného postupu, který má jasný cíl, začátek, konec a pravidla.

!!! info "Důležitá myšlenka"
    Program je zápis algoritmu pro počítač nebo zařízení. Když je algoritmus nejasný, bude nejasný i program.

## 1. Problém, postup, algoritmus

V běžné řeči často říkáme „postup“ skoro všemu. V informatice ale potřebujeme být přesnější.

| Pojem | Význam | Příklad |
| --- | --- | --- |
| Problém | Situace, kterou chceme vyřešit. | Chci zjistit, jestli je ve třídě moc teplo. |
| Postup | Popis kroků, které vedou k nějakému výsledku. | Změř teplotu a podle výsledku něco zobraz. |
| Algoritmus | Přesný, konečný a proveditelný postup pro řešení určitého problému. | Změř teplotu. Je-li vyšší než 25 C, zobraz varování, jinak zobraz OK. |
| Program | Algoritmus zapsaný tak, aby jej mohl vykonat počítač nebo zařízení. | Bloky v MakeCode nebo kód v Pythonu. |

!!! tip "První otázka před programováním"
    Neptáme se hned „který blok použiju?“. Nejdřív se ptáme: **co má být vstup, co výstup a podle jakého pravidla se má rozhodnout?**

## 2. Vstup, zpracování, výstup

Mnoho úloh lze popsat jednoduchou trojicí:

1. **vstup** - co program dostane nebo zjistí,
2. **zpracování** - jak s tím naloží,
3. **výstup** - co má oznámit, zobrazit nebo provést.

```mermaid
flowchart LR
    input[Vstup] --> process[Zpracování]
    process --> output[Výstup]
```

### Ukázka: kontrola teploty

| Část | Popis |
| --- | --- |
| Vstup | Aktuální teplota z čidla. |
| Zpracování | Porovnání teploty s hranicí 25 C. |
| Výstup | Ikona „POZOR“, pokud je teplota vyšší než 25 C; jinak ikona „OK“. |

Tento popis ještě není program. Je to ale dobrý začátek, protože už víme, co má program sledovat a jaký výsledek očekáváme.

## 3. Vlastnosti algoritmu

Abychom mohli postup nazvat algoritmem, měl by splňovat několik vlastností.

| Vlastnost | Otázka pro kontrolu | Příklad problému |
| --- | --- | --- |
| Jednoznačnost | Je jasné, co přesně se má v každém kroku udělat? | „Trochu zahřej vodu“ není jednoznačné. |
| Konečnost | Skončí postup po konečném počtu kroků? | „Míchej, dokud to nebude hezké“ nemusí skončit. |
| Proveditelnost | Dá se každý krok opravdu provést dostupnými prostředky? | Micro:bit neumí sám ochutnat čaj. |
| Správnost | Dává postup pro dané vstupy očekávaný výsledek? | Při teplotě 30 C má ukázat varování. |
| Obecnost | Funguje postup pro více vstupů, nebo jen pro jeden případ? | Nejen pro 30 C, ale pro libovolnou naměřenou teplotu. |

!!! warning "Pozor na slova z běžné řeči"
    Slova jako „trochu“, „hezky“, „brzy“, „přiměřeně“ nebo „normálně“ mohou člověku stačit, ale pro algoritmus bývají příliš neurčitá.

## 4. Ukázka: je postup algoritmem?

Porovnejme dva zápisy stejné úlohy.

### Nejasný postup

1. Změř teplotu.
2. Když je moc teplo, upozorni.
3. Jinak ukaž, že je to dobré.

Pro člověka je postup zhruba pochopitelný, ale pro program nestačí. Není jasné, co znamená „moc teplo“ ani jak má vypadat upozornění.

### Přesnější algoritmus

1. Změř aktuální teplotu.
2. Pokud je teplota větší než 25 C, zobraz na LED matici vykřičník.
3. Jinak zobraz fajfku.
4. Skonči.

Tento zápis už je mnohem použitelnější. Má vstup, jasnou podmínku, dvě možné reakce a konec.

## Schéma průběhu

```mermaid
flowchart TD
    start([Start])
    measure[Změř teplotu]
    decision{Je teplota větší než 25 C?}
    warning[Zobraz vykřičník]
    ok[Zobraz fajfku]
    end_node([Konec])

    start --> measure --> decision
    decision -- ANO --> warning --> end_node
    decision -- NE --> ok --> end_node
```

## 5. Pro jaké vstupy algoritmus funguje

Algoritmus nemusí fungovat pro všechny možné situace na světě. Musíme ale umět říct, pro které vstupy je navržený.

| Algoritmus | Funguje pro | Nefunguje dobře pro |
| --- | --- | --- |
| Rozhodnutí podle teploty | Číselnou hodnotu teploty. | Text „teplo“, nefunkční čidlo, chybějící hodnotu. |
| Rozhodnutí podle tlačítka | Stisk A, B nebo A+B. | Situaci, kdy chceme rozpoznat hlasový příkaz. |
| Hod kostkou | Náhodné číslo 1 až 6. | Hru, která potřebuje deset různých výsledků. |

Při návrhu algoritmu je užitečné napsat si nejen běžné vstupy, ale i hraniční nebo problematické případy.

## 6. Kdy je problém vhodný pro algoritmus

Algoritmicky se dobře řeší úlohy, u kterých umíme popsat pravidla. Hůř se algoritmizují úlohy, které závisí na osobním dojmu, tvořivosti nebo nejasném hodnocení.

| Úloha | Hodí se pro algoritmus? | Proč |
| --- | --- | --- |
| Zobraz varování při teplotě nad 25 C. | Ano. | Podmínka je přesná a měřitelná. |
| Vyber nejlepší písničku na večírek. | Spíše ne přímo. | „Nejlepší“ závisí na vkusu lidí. |
| Spočítej body ve hře. | Ano. | Body se dají přesně přičítat a porovnávat. |
| Rozhodni, jestli je obrázek pěkný. | Spíše ne jednoduše. | Kritérium není jednoznačné. |

## Praktický úkol

Vyber jednu z běžných situací a přepiš ji do algoritmu:

- ranní příprava do školy,
- kontrola, jestli si mám vzít deštník,
- pravidla jednoduché hry,
- rozhodnutí, jestli má Micro:bit zobrazit varování.

U svého algoritmu napiš:

1. jaký problém řeší,
2. jaký je vstup,
3. jaký je výstup,
4. jaké jsou podmínky,
5. pro jaké vstupy algoritmus funguje,
6. kde by mohl být postup nejednoznačný.

## Zkus změnit

- Změň hranici teploty z 25 C na jinou hodnotu. Změní se algoritmus, nebo jen jedna podmínka?
- Přidej třetí výstup: když je teplota přesně 25 C, zobraz neutrální ikonu.
- Najdi v běžném návodu jedno slovo, které by počítači nestačilo.

## Časté chyby

!!! warning "Častá chyba: Popisujeme přání místo postupu"
    **Proč vznikne:** Napíšeme „Micro:bit pozná, že je horko“, ale neřekneme, podle čeho to pozná.

    **Oprava:** Přepiš přání na měřitelnou podmínku, například „teplota je větší než 25 C“.

!!! warning "Častá chyba: Chybí výstup"
    **Proč vznikne:** Víme, co program zjišťuje, ale nenapíšeme, co má udělat s výsledkem.

    **Oprava:** Ke každé větvi rozhodnutí dopiš konkrétní reakci.

!!! warning "Častá chyba: Postup nemá konec"
    **Proč vznikne:** V běžné řeči řekneme „opakuj podle potřeby“, ale algoritmus neví, kdy přestat.

    **Oprava:** Urči počet opakování nebo podmínku ukončení.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| Problém | Situace, kterou chceme vyřešit. |
| Algoritmus | Přesný, konečný a proveditelný postup vedoucí k řešení. |
| Vstup | Údaje nebo stav, ze kterých postup vychází. |
| Zpracování | Pravidla, výpočty nebo rozhodnutí uvnitř postupu. |
| Výstup | Výsledek, který má postup dodat. |
| Podmínka řešení | Omezení, za kterých postup funguje. |

## Co už umím

- [ ] umím vysvětlit rozdíl mezi problémem, postupem a algoritmem,
- [ ] umím u jednoduché úlohy určit vstup a výstup,
- [ ] umím popsat podmínky, za kterých algoritmus funguje,
- [ ] umím najít nejednoznačné místo v postupu,
- [ ] umím rozhodnout, zda se problém hodí pro algoritmické řešení.

## Shrnutí

!!! success "Zapamatuj si"
    Algoritmus je přesný postup pro řešení problému. Nejdřív potřebujeme vědět, jaký je vstup, co má být výstup a podle jakých pravidel se má postup rozhodovat. Teprve potom má smysl převádět algoritmus do programu.
