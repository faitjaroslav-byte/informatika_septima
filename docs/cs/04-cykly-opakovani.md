# Kapitola 4 - Cykly a opakování

<div class="lesson-meta">
<strong>Doporučený čas:</strong> 8 vyučovacích hodin<br>
<strong>Výstup kapitoly:</strong> Žák rozpozná opakující se část algoritmu, zvolí vhodný typ cyklu a vysvětlí rozdíl mezi užitečným a chybným nekonečným opakováním.
</div>

## Co se naučíš

- najít v postupu část, která se opakuje,
- použít cyklus s pevným počtem opakování,
- použít cyklus řízený podmínkou,
- vysvětlit, proč Micro:bit často používá trvalé opakování,
- rozpoznat nekonečný cyklus, který je záměrný,
- najít nekonečný cyklus, který vznikl omylem,
- popsat, co se děje před cyklem, uvnitř cyklu a po cyklu.

## Proč to potřebujeme

Počítače a mikrokontroléry jsou velmi dobré v opakování. Micro:bit může stále dokola měřit teplotu, čekat na tlačítko, blikat, počítat body nebo sledovat okolí. Bez cyklů bychom museli stejné kroky psát znovu a znovu.

!!! info "Důležitá myšlenka"
    Cyklus opakuje stejnou část postupu. Musíme ale vědět, **co se opakuje**, **kolikrát nebo dokud kdy** a **co se má změnit mezi jednotlivými opakováními**.

## 1. Kde v postupu hledat opakování

Opakování poznáš podle slov jako:

- opakuj,
- dokud,
- pořád,
- každou sekundu,
- pro každou hodnotu,
- znovu se zeptej,
- měř stále dokola.

### Ukázka bez cyklu

1. Zobraz srdce.
2. Počkej půl sekundy.
3. Zhasni displej.
4. Počkej půl sekundy.
5. Zobraz srdce.
6. Počkej půl sekundy.
7. Zhasni displej.
8. Počkej půl sekundy.

Tento postup je dlouhý a opakuje stejné kroky.

### Stejný postup s cyklem

1. Opakuj 2krát:
    - zobraz srdce,
    - počkej půl sekundy,
    - zhasni displej,
    - počkej půl sekundy.

Zápis je kratší a lépe ukazuje hlavní myšlenku.

## 2. Cyklus s pevným počtem opakování

Tento cyklus použijeme, když předem víme, kolikrát se má akce zopakovat.

| Situace | Počet opakování je známý? | Vhodný zápis |
| --- | --- | --- |
| Blikni třikrát. | Ano. | Opakuj 3krát. |
| Zobraz odpočet 5, 4, 3, 2, 1. | Ano. | Opakuj pro pět hodnot. |
| Ptej se, dokud hráč nechce skončit. | Ne. | Cyklus podle podmínky. |

### Pseudokód

```text
opakuj 3krát:
    zobraz srdce
    počkej 0,5 sekundy
    zhasni displej
    počkej 0,5 sekundy
```

## Schéma průběhu

```mermaid
flowchart TD
    start([Start])
    set_count[Nastav počet opakování na 3]
    decision{Zbývá opakování?}
    show[Zobraz srdce]
    wait1[Počkej]
    clear[Zhasni displej]
    wait2[Počkej]
    decrease[Sniž počet opakování]
    end_node([Konec])

    start --> set_count --> decision
    decision -- ANO --> show --> wait1 --> clear --> wait2 --> decrease --> decision
    decision -- NE --> end_node
```

## 3. Cyklus řízený podmínkou

Podmíněný cyklus použijeme, když nevíme předem, kolikrát se bude opakovat. Program pokračuje, dokud platí podmínka.

### Ukázka: čekání na správný vstup

```text
dokud není stisknuto tlačítko A:
    zobraz tečku

zobraz fajfku
```

Tady nevíme, kdy uživatel tlačítko stiskne. Může to být za jednu sekundu, za deset sekund nebo vůbec.

!!! warning "Pozor na podmínku ukončení"
    U podmíněného cyklu musí být jasné, co může způsobit jeho konec. Pokud se tato věc nikdy nestane, cyklus poběží pořád.

## 4. Trvalé opakování u Micro:bitu

V programech pro Micro:bit je trvalé opakování často záměr. Deska má stále sledovat okolí a reagovat.

Příklad:

```text
opakuj stále:
    změř úroveň světla
    pokud je tma:
        zobraz měsíc
    jinak:
        zhasni displej
```

Tento cyklus nemá skončit. Micro:bit se chová jako malé zařízení, které pořád sleduje světlo v okolí.

| Nekonečný cyklus | Je to problém? | Proč |
| --- | --- | --- |
| Micro:bit stále měří světlo. | Ne. | To je účel zařízení. |
| Program stále vypisuje stejný text a nejde zastavit. | Spíše ano. | Uživatel nemá kontrolu. |
| Hra stále čeká na stisk tlačítka. | Záleží na zadání. | Pokud jde o menu, může to být správně. |

## 5. Co se děje před cyklem, uvnitř cyklu a po cyklu

Při návrhu cyklu si rozděl algoritmus na tři části.

| Část | Otázka | Příklad |
| --- | --- | --- |
| Před cyklem | Co musím nastavit před začátkem opakování? | Počítadlo bodů nastav na 0. |
| Uvnitř cyklu | Co se má opakovat? | Změř hodnotu a vyhodnoť ji. |
| Po cyklu | Co se má stát po skončení opakování? | Zobraz konečný výsledek. |

U Micro:bitu často žádná část „po cyklu“ nenastane, protože program běží stále. U her nebo odpočtů ale konec cyklu smysl má.

## 6. Nekonečný cyklus omylem

Nekonečný cyklus vznikne omylem, když se podmínka nikdy nezmění tak, aby cyklus skončil.

### Problémový algoritmus

```text
počet = 0

dokud počet < 5:
    zobraz počet
```

Proměnná `počet` se uvnitř cyklu nemění. Hodnota zůstane 0, podmínka `počet < 5` bude pořád platit a cyklus nikdy neskončí.

### Opravený algoritmus

```text
počet = 0

dokud počet < 5:
    zobraz počet
    počet = počet + 1
```

Teď se hodnota v každém opakování zvýší. Po několika průchodech podmínka přestane platit a cyklus skončí.

## 7. Vnořené opakování

Někdy se opakuje skupina kroků a uvnitř ní se opakuje ještě něco dalšího. Tomu říkáme vnořené opakování.

Příklad pro jednoduchou animaci:

1. Opakuj 3krát:
    - postupně rozsviť tři obrázky,
    - po každém obrázku krátce počkej.

Vnořené cykly jsou užitečné, ale rychle zvyšují složitost. Používej je jen tehdy, když opravdu zpřehlední řešení.

## Praktický úkol

Navrhni algoritmus minutky pro Micro:bit:

1. nastav počáteční čas,
2. každou sekundu zobraz zbývající hodnotu,
3. po dosažení nuly zobraz upozornění,
4. přidej možnost zastavit minutku tlačítkem.

U algoritmu napiš:

- co se děje před cyklem,
- co se opakuje uvnitř cyklu,
- jaká podmínka cyklus ukončí,
- co se stane po ukončení cyklu.

## Zkus změnit

- Změň minutku na odpočet od 10.
- Přidej zvukový výstup po skončení odpočtu.
- Navrhni verzi, která běží stále a jen zobrazuje aktuální stav.
- Najdi v algoritmu místo, kde by mohl vzniknout nekonečný cyklus omylem.

## Časté chyby

!!! warning "Častá chyba: Opakuje se příliš mnoho kroků"
    **Proč vznikne:** Do cyklu vložíme i kroky, které se mají provést jen jednou.

    **Oprava:** Rozděl si algoritmus na části před cyklem, uvnitř cyklu a po cyklu.

!!! warning "Častá chyba: Chybí změna hodnoty"
    **Proč vznikne:** Podmínka cyklu závisí na hodnotě, která se uvnitř cyklu nikdy nezmění.

    **Oprava:** Zkontroluj, co má v každém průchodu přiblížit cyklus ke konci.

!!! warning "Častá chyba: Nekonečný cyklus považujeme vždy za chybu"
    **Proč vznikne:** Z jiných programovacích prostředí známe nekonečný cyklus hlavně jako problém.

    **Oprava:** U Micro:bitu se ptej, zda má zařízení běžet stále. Pokud ano, může být trvalé opakování správný návrh.

## Tahák

| Pojem | Stručné vysvětlení |
| --- | --- |
| Cyklus | Část algoritmu, která se opakuje. |
| Tělo cyklu | Kroky, které se opakují. |
| Pevný počet opakování | Cyklus, u kterého víme počet průchodů předem. |
| Podmíněný cyklus | Cyklus, který běží, dokud platí podmínka. |
| Nekonečný cyklus | Cyklus, který se sám neukončí. |
| Vnořený cyklus | Cyklus uvnitř jiného cyklu. |

## Co už umím

- [ ] umím rozpoznat opakující se část algoritmu,
- [ ] umím použít cyklus s pevným počtem opakování,
- [ ] umím navrhnout cyklus řízený podmínkou,
- [ ] umím vysvětlit, kdy je nekonečný cyklus záměr,
- [ ] umím najít chybu, kvůli které cyklus nikdy neskončí,
- [ ] umím popsat, co patří před cyklus, do cyklu a za cyklus.

## Shrnutí

!!! success "Zapamatuj si"
    Cyklus používáme, když se část postupu opakuje. Někdy známe počet opakování předem, jindy opakujeme podle podmínky. U Micro:bitu může být trvalé opakování správné, pokud má deska stále sledovat okolí nebo čekat na vstup.
