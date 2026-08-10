# Kapitola 9 - Testování a ladění programu

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 6 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák otestuje program podle zadání, najde chybu, vysvětlí její příčinu, opraví ji a ověří, že oprava funguje.
</div>

## Co se naučíš

- vysvětlit rozdíl mezi spuštěním programu a testováním,
- připravit testovací scénář,
- rozlišit chybu zápisu, logickou chybu, chybu návrhu a chybu testování,
- najít místo, kde se program chová jinak než zadání,
- použít jednoduchý postup ladění,
- opravit chybu a znovu provést test,
- navrhnout vylepšení podle výsledků testování.

## Proč to potřebujeme

Chyba v programu není ostuda. Je to informace. Programování není jen skládání bloků, ale také ověřování, zda řešení opravdu odpovídá zadání. Čím dřív chybu najdeš, tím snáz ji opravíš.

!!! info "Důležitá myšlenka"
    Testování znamená porovnat skutečné chování programu s očekávaným chováním. Nestačí říct „program se spustil“.

## 1. Spuštění není test

Když program spustíš a něco se zobrazí, ještě to neznamená, že funguje správně. Test musí mít předem dané očekávání.

| Situace | Je to test? | Proč |
| --- | --- | --- |
| Spustím program a podívám se, co udělá. | Ne úplně. | Nemám předem určený očekávaný výsledek. |
| Stisknu A a očekávám zobrazení `ON`. | Ano. | Porovnávám skutečný výsledek s očekáváním. |
| Změřím světlo ve tmě a očekávám varování. | Ano. | Testuji konkrétní vstup a výstup. |
| Nahraju program do desky a nezkusím tlačítka. | Ne. | Neověřil jsem důležité chování. |

!!! tip "Test napiš předem"
    Když si testovací kroky připravíš před spuštěním programu, budeš méně hádat a více ověřovat.

## 2. Testovací scénář

Testovací scénář je seznam kroků, vstupů a očekávaných výsledků.

### Ukázka: program s režimem měření

Zadání:

- po startu zobraz `OFF`,
- tlačítko A zapne měření,
- tlačítko B vypne měření,
- při zapnutém měření se při vysoké teplotě zobrazí varování.

| Krok testu | Vstup / situace | Očekávaný výsledek | Skutečný výsledek |
| --- | --- | --- | --- |
| 1 | Spuštění programu | Zobrazí se `OFF`. |  |
| 2 | Stisk A | Zobrazí se `ON`. |  |
| 3 | Vysoká teplota při zapnutém měření | Zobrazí se varování. |  |
| 4 | Stisk B | Zobrazí se `OFF`. |  |
| 5 | Vysoká teplota při vypnutém měření | Varování se nezobrazí. |  |

Poslední krok je důležitý. Ověřuje, že program nereaguje jen na teplotu, ale také respektuje zapnutý nebo vypnutý režim.

## 3. Typy chyb

Různé chyby se hledají různě. Nejdřív je dobré pojmenovat, s jakým typem chyby pracujeme.

| Typ chyby | Jak se projevuje | Příklad |
| --- | --- | --- |
| Chyba zápisu | Program nejde spustit nebo nahrát. | Chybí část bloku nebo je blok na špatném místě. |
| Logická chyba | Program běží, ale dává špatný výsledek. | Při teplotě 30 C zobrazí `OK`. |
| Chyba návrhu | Program dělá to, co jsme napsali, ale zadání bylo promyšlené špatně. | Nevíme, co se má stát při teplotě přesně 25 C. |
| Chyba testování | Test je neúplný nebo kontroluje špatnou věc. | Neotestujeme vypnutý režim měření. |

!!! warning "Pozor"
    Když program běží, ještě neznamená, že je logicky správně. Některé chyby se projeví až při konkrétním vstupu.

## 4. Postup ladění

Ladění je systematické hledání a oprava chyby. Pomáhá postupovat po malých krocích.

```mermaid
flowchart TD
    start([Program se chová špatně])
    expected[Popiš očekávané chování]
    actual[Popiš skutečné chování]
    locate[Najdi místo rozdílu]
    cause[Vysvětli pravděpodobnou příčinu]
    fix[Oprav jednu věc]
    retest[Znovu otestuj]
    done{Funguje podle zadání?}
    end_node([Hotovo])

    start --> expected --> actual --> locate --> cause --> fix --> retest --> done
    done -- ANO --> end_node
    done -- NE --> locate
```

!!! tip "Opravuj jednu věc"
    Když změníš najednou pět částí programu, těžko poznáš, která změna chybu opravila nebo přidala novou.

## 5. Hledání rozdílu

Při ladění si napiš dvě věty:

1. **Očekával jsem, že...**
2. **Ve skutečnosti se stalo, že...**

Příklad:

| Očekávání | Skutečnost | Možná příčina |
| --- | --- | --- |
| Po stisku A se zobrazí `ON`. | Zůstane `OFF`. | Událost tlačítka A není správně připojená. |
| Při teplotě nad 25 C se zobrazí varování. | Varování se zobrazí i při 25 C. | Použitá podmínka je `>= 25` místo `> 25`. |
| Po stisku B se měření vypne. | Program dál měří. | Proměnná stavu se po stisku B nezmění. |

Rozdíl mezi očekáváním a skutečností tě vede k místu, kde začít hledat.

## 6. Hraniční testy

Chyby v podmínkách se často objeví na hranici.

Zadání: „Varuj při teplotě vyšší než 25 C.“

| Test | Očekávaný výsledek |
| --- | --- |
| 24 C | Bez varování. |
| 25 C | Bez varování. |
| 26 C | Varování. |

Pokud program varuje už při 25 C, podmínka neodpovídá zadání.

## 7. Testování událostí

U událostí testujeme nejen jeden stisk, ale i opakované použití a kombinace.

| Test | Co ověřuje |
| --- | --- |
| Stisk A po startu. | Základní reakci. |
| Stisk A několikrát za sebou. | Opakovatelnost reakce. |
| Stisk B po stisku A. | Přechod mezi stavy. |
| Stisk A+B. | Kombinovanou událost, pokud ji program používá. |
| Žádný stisk. | Chování programu v klidu. |

!!! warning "Častá chyba: testujeme jen šťastnou cestu"
    Šťastná cesta je situace, kdy uživatel udělá přesně to, co očekáváme. Program ale potřebuje fungovat i při jiném pořadí vstupů.

## 8. Ladění pomocí dočasného výstupu

Někdy nevíme, jakou hodnotu program právě používá. Pomůže dočasně zobrazit proměnnou nebo stav.

Příklad:

```text
stále opakuj:
    svetlo = změř světlo
    zobraz svetlo
```

Tento výstup nemusí zůstat ve finálním programu. Pomáhá jen při hledání vhodné hranice nebo chyby.

!!! info "Dočasný výstup"
    Dočasný výstup je ladicí pomůcka. Před odevzdáním programu zkontroluj, zda v něm nezůstaly pomocné zprávy, které uživatel nepotřebuje.

## 9. Oprava a opakovaný test

Po opravě je nutné test zopakovat. Nestačí říct, že jsme změnili blok.

| Krok | Proč |
| --- | --- |
| Oprav jednu část programu. | Změna má jasný účel. |
| Spusť stejný test znovu. | Ověříš, že chyba opravdu zmizela. |
| Zkontroluj i sousední situace. | Oprava mohla rozbít jinou větev. |
| Zapiš, co se změnilo. | Při skupinové práci ostatní vědí, co bylo opraveno. |

## 10. Vylepšení není totéž co oprava

Oprava odstraňuje chybu proti zadání. Vylepšení přidává něco navíc nebo zlepšuje použitelnost.

| Změna | Oprava, nebo vylepšení? |
| --- | --- |
| Podmínka se změní z `>= 25` na `> 25`, aby odpovídala zadání. | Oprava |
| Varovná ikona se změní na čitelnější symbol. | Vylepšení |
| Program po stisku B skutečně vypne měření. | Oprava |
| Přidá se krátký potvrzovací tón. | Vylepšení |

Obojí je důležité, ale při ladění nejdřív oprav chybu. Teprve potom program vylepšuj.

## Praktický úkol

Dostaneš nebo vytvoříš program s chybami.

Program má podle zadání:

1. po startu zobrazit `OFF`,
2. po stisku A zapnout režim měření,
3. po stisku B režim měření vypnout,
4. při zapnutém měření zobrazit varování, pokud hodnota překročí hranici,
5. při vypnutém měření varování nezobrazovat.

Tvůj úkol:

1. napiš testovací scénář,
2. proveď testy,
3. zapiš alespoň dvě nalezené chyby,
4. u každé chyby napiš očekávané a skutečné chování,
5. oprav chyby,
6. zopakuj testy,
7. navrhni jedno vylepšení, které není nutné pro splnění zadání.

## Zkus změnit

- Přidej test hraniční hodnoty.
- Přidej test, kdy uživatel stiskne tlačítka v jiném pořadí.
- Dočasně zobraz hodnotu proměnné a ověř, zda se mění správně.
- Oprav jednu chybu a sleduj, jestli se nezměnilo chování jiné části programu.
- Napiš krátkou poznámku, jak jsi chybu našel.

## Časté chyby

!!! warning "Častá chyba: Testujeme jen po opravě"
    **Proč vznikne:** Chceme rychle ověřit, že už je vše v pořádku, ale nevíme přesně, co bylo špatně předtím.

    **Oprava:** Nejdřív zapiš selhávající test, potom opravuj.

!!! warning "Častá chyba: Měníme více věcí najednou"
    **Proč vznikne:** Zkoušíme rychle všechno, co nás napadne.

    **Oprava:** Změň jednu věc, spusť test a teprve potom pokračuj.

!!! warning "Častá chyba: Chybu hledáme jen v blocích"
    **Proč vznikne:** Předpokládáme, že zadání i algoritmus jsou správně.

    **Oprava:** Zkontroluj i návrh: vstupy, výstupy, podmínky a hraniční hodnoty.

!!! warning "Častá chyba: Oprava není ověřená"
    **Proč vznikne:** Po změně programu už test nespustíme znovu.

    **Oprava:** Každá oprava musí projít stejným testem, na kterém se chyba projevila.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| Test | Porovnání očekávaného a skutečného chování. |
| Testovací scénář | Seznam kroků, vstupů a očekávaných výsledků. |
| Chyba zápisu | Chyba, kvůli které program nejde spustit nebo nahrát. |
| Logická chyba | Program běží, ale rozhoduje nebo počítá špatně. |
| Chyba návrhu | Zadání nebo algoritmus neřeší důležitou situaci. |
| Ladění | Systematické hledání a oprava chyby. |
| Dočasný výstup | Pomocné zobrazení hodnoty při ladění. |

## Co už umím

- [ ] umím vysvětlit rozdíl mezi spuštěním a testováním,
- [ ] umím připravit testovací scénář,
- [ ] umím porovnat očekávané a skutečné chování,
- [ ] umím rozlišit různé typy chyb,
- [ ] umím najít pravděpodobnou příčinu chyby,
- [ ] umím opravit jednu věc a znovu ji otestovat,
- [ ] umím navrhnout vylepšení až po opravě chyby.

## Návaznost na ŠVP

- Otestuje správnost a použitelnost svého řešení.
- Najde chybu v programu a opraví ji.
- Navrhne a realizuje potřebná vylepšení.

## Shrnutí

!!! success "Zapamatuj si"
    Testování je běžná součást programování. Nejdřív popiš očekávané chování, potom zjisti skutečné chování, najdi rozdíl, oprav jednu věc a stejný test zopakuj. Tak se z chyby stává cesta ke spolehlivějšímu programu.
