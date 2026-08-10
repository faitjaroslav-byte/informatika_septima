# Kapitola 5 - První programy pro Micro:bit

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 8 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák vytvoří jednoduchý program pro Micro:bit, spustí jej v simulátoru, nahraje jej do desky a otestuje jeho funkčnost podle zadání.
</div>

## Co se naučíš

- rozlišit návrh algoritmu, program a test,
- zorientovat se v prostředí MakeCode,
- vytvořit první program pro Micro:bit,
- použít bloky `při startu` a `stále opakuj`,
- přidat reakci na stisk tlačítka,
- spustit program v simulátoru,
- nahrát program do skutečné desky,
- popsat, podle čeho poznáš, že program funguje správně.

## Proč to potřebujeme

V prvních kapitolách jsme algoritmy zapisovali slovy, diagramem a pseudokódem. Teď stejný způsob přemýšlení použijeme v programovacím prostředí pro Micro:bit. Cílem není jen „něco rozblikat“, ale vytvořit program, který odpovídá zadání a dá se ověřit.

!!! info "Důležitá myšlenka"
    Simulátor ukáže první výsledek rychle, ale skutečná deska ověří, jak se program chová v reálném prostředí.

## 1. Od algoritmu k programu

Před programováním si vždy napiš krátký návrh. Stačí několik vět nebo jednoduchý seznam kroků.

### Zadání

Micro:bit má fungovat jako osobní jmenovka:

- po spuštění zobrazí iniciály,
- po stisku tlačítka A zobrazí symbol,
- po stisku tlačítka B zobrazí krátký text.

### Návrh algoritmu

1. Po spuštění zobraz iniciály.
2. Pokud uživatel stiskne tlačítko A, zobraz symbol.
3. Pokud uživatel stiskne tlačítko B, zobraz krátký text.

Tento návrh je jednoduchý, ale už obsahuje tři samostatné části programu: start a dvě události.

## 2. Základní části programu pro Micro:bit

V MakeCode se program často skládá z bloků, které říkají, **kdy** se má část programu spustit.

| Blok / část | Kdy se spustí | Typické použití |
| --- | --- | --- |
| `při startu` | Jednou po spuštění programu. | Nastavení, úvodní zpráva, počáteční hodnota. |
| `stále opakuj` | Pořád dokola. | Průběžné měření, sledování okolí, animace. |
| `při stisku tlačítka A` | Ve chvíli, kdy uživatel stiskne A. | Reakce na volbu nebo potvrzení. |
| `při zatřesení` | Ve chvíli, kdy deska rozpozná gesto. | Náhodná volba, spuštění akce. |

!!! tip "Událost není cyklus"
    Blok `při stisku tlačítka A` se nespouští pořád. Spustí se až ve chvíli, kdy nastane daná událost.

## 3. Schéma programu jmenovky

```mermaid
flowchart TD
    start([Spuštění programu])
    init[Zobraz iniciály]
    wait[Čekej na událost]
    button_a{Stisknuto A?}
    button_b{Stisknuto B?}
    show_icon[Zobraz symbol]
    show_text[Zobraz text]

    start --> init --> wait
    wait --> button_a
    button_a -- ANO --> show_icon --> wait
    button_a -- NE --> button_b
    button_b -- ANO --> show_text --> wait
    button_b -- NE --> wait
```

Diagram ukazuje logiku programu. V MakeCode ji můžeme zapsat pomocí samostatných událostních bloků. Není nutné kreslit v programu šipky, ale je důležité chápat, kdy se která část spouští.

## 4. První program v MakeCode

Vytvoř nový projekt v prostředí MakeCode pro Micro:bit. Program sestav takto:

1. Do bloku `při startu` vlož zobrazení iniciál.
2. Přidej blok `při stisku tlačítka A`.
3. Do něj vlož zobrazení jednoduchého symbolu.
4. Přidej blok `při stisku tlačítka B`.
5. Do něj vlož zobrazení krátkého textu.

### Pseudokód programu

```text
při startu:
    zobraz "JF"

při stisku tlačítka A:
    zobraz ikonu srdce

při stisku tlačítka B:
    zobraz "Ahoj"
```

!!! warning "Pozor na dlouhý text"
    LED matice Micro:bitu je malá. Dlouhý text se posouvá pomalu, takže pro rychlou reakci je často lepší ikona nebo jedno písmeno.

## 5. Simulátor

Simulátor je virtuální Micro:bit v prohlížeči. Pomůže rychle ověřit základní chování programu.

Při testování v simulátoru zkontroluj:

| Co testuješ | Jak poznáš, že je to správně |
| --- | --- |
| Start programu | Po spuštění se zobrazí iniciály. |
| Tlačítko A | Po kliknutí na A se zobrazí symbol. |
| Tlačítko B | Po kliknutí na B se zobrazí text. |
| Opakované použití | Tlačítka fungují i po více stiscích. |

Simulátor je rychlý, ale nemusí přesně ukázat všechny vlastnosti skutečné desky, například pohodlí čtení textu na LED matici nebo chování při pohybu.

## 6. Nahrání programu do desky

Po ověření v simulátoru program nahraj do Micro:bitu. Přesný postup se může lišit podle počítače a prohlížeče, ale smysl je vždy stejný:

1. připojit Micro:bit k počítači,
2. stáhnout nebo odeslat program do desky,
3. počkat na dokončení nahrávání,
4. program vyzkoušet přímo na desce.

!!! info "Důležitá myšlenka"
    Program není hotový ve chvíli, kdy se nahraje. Hotový je až tehdy, když splní zadání při testu.

## 7. Testovací scénář

Před odevzdáním programu si připrav jednoduchý testovací scénář.

| Krok testu | Očekávaný výsledek | Splněno? |
| --- | --- | --- |
| Spustím Micro:bit. | Zobrazí se iniciály. |  |
| Stisknu A. | Zobrazí se symbol. |  |
| Stisknu B. | Zobrazí se text. |  |
| Stisknu A znovu. | Symbol se zobrazí znovu. |  |
| Odpojím a znovu připojím desku. | Program se spustí od začátku. |  |

Takový test je jednoduchý, ale učí důležitý návyk: porovnávat skutečné chování s očekávaným.

## 8. Návrh před bloky

U krátkého programu může svádět začít rovnou skládat bloky. Zkus si ale držet stejný postup jako u algoritmů:

1. napiš zadání,
2. popiš vstupy a výstupy,
3. navrhni postup,
4. vytvoř program,
5. otestuj,
6. uprav.

```mermaid
flowchart LR
    task[Zadání] --> design[Návrh algoritmu]
    design --> program[Program v MakeCode]
    program --> test[Test]
    test --> improve[Úprava]
    improve --> test
```

!!! tip "Krátký návrh šetří čas"
    U jednoduchého programu stačí tři řádky. I tak ale pomohou odhalit, že chybí reakce na některé tlačítko nebo že výstup není jasný.

## Praktický úkol

Vytvoř osobní jmenovku pro Micro:bit.

Program musí splnit:

1. po spuštění zobrazí iniciály nebo krátké označení,
2. po stisku tlačítka A zobrazí ikonu,
3. po stisku tlačítka B zobrazí krátký text,
4. v simulátoru projde testem,
5. na skutečné desce se chová stejně jako v simulátoru.

K programu odevzdej krátký návrh algoritmu a testovací scénář.

## Zkus změnit

- Změň ikonu po stisku tlačítka A.
- Přidej reakci na současný stisk A+B.
- Uprav text tak, aby byl na LED matici čitelnější.
- Přidej krátkou animaci po spuštění.
- Napiš, co se má stát, když uživatel nestiskne žádné tlačítko.

## Časté chyby

!!! warning "Častá chyba: Program funguje jen v simulátoru"
    **Proč vznikne:** V simulátoru neřešíme čitelnost, rychlost textu nebo fyzické ovládání.

    **Oprava:** Po nahrání do desky program projdi znovu podle stejného testovacího scénáře.

!!! warning "Častá chyba: Chybí chování po startu"
    **Proč vznikne:** Soustředíme se na tlačítka a zapomeneme, co má uživatel vidět hned po spuštění.

    **Oprava:** Do návrhu vždy napiš, co se stane při startu programu.

!!! warning "Častá chyba: Příliš dlouhá zpráva"
    **Proč vznikne:** Text vypadá v editoru krátce, ale na LED matici se posouvá pomalu.

    **Oprava:** Použij kratší text, zkratku nebo ikonu.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| MakeCode | Prostředí pro tvorbu programů pro Micro:bit. |
| Simulátor | Virtuální Micro:bit v prohlížeči. |
| `při startu` | Část programu spuštěná jednou po zapnutí. |
| Událost | Něco, co spustí část programu, například stisk tlačítka. |
| Testovací scénář | Seznam kroků a očekávaných výsledků. |
| Nahrání programu | Přenos programu do skutečné desky. |

## Co už umím

- [ ] umím vytvořit jednoduchý projekt v MakeCode,
- [ ] umím použít blok `při startu`,
- [ ] umím přidat reakci na tlačítko A nebo B,
- [ ] umím spustit program v simulátoru,
- [ ] umím nahrát program do Micro:bitu,
- [ ] umím otestovat program podle předem napsaného scénáře.

## Návaznost na ŠVP

- Vytvoří program pro desku, nahraje jej a otestuje funkčnost.
- Vývoj programu, nahrání programu do Micro:bitu, testování programu.
- Ladění programu.

## Shrnutí

!!! success "Zapamatuj si"
    První program pro Micro:bit má stejnou logiku jako algoritmus na papíře. Nejdřív víš, co má program dělat, potom ho sestavíš v MakeCode, otestuješ v simulátoru a nakonec ověříš na skutečné desce.
