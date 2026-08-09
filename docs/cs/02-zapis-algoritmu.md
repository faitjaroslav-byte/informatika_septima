# Kapitola 2 - Zapis algoritmu

<div class="lesson-meta">
<strong>Doporuceny cas:</strong> 6 vyucovacich hodin<br>
<strong>Vystup kapitoly:</strong> Zak zapise stejny algoritmus ruznymi zpusoby a posoudi, ktery zapis je pro danou situaci nejprehlednejsi.
</div>

## Motivace

Stejny postup lze popsat vetami, tabulkou, diagramem, pseudokodem nebo programem. Dobry zapis pomaha najit chybu driv, nez zacneme programovat.

## Co se naucis

- zapisovat postup prirozenym jazykem,
- pouzit jednoduchy vyvojovy diagram,
- cist a psat jednoduchy pseudokod,
- porovnat ruzne zapisy podle prehlednosti a jednoznacnosti,
- prevest jeden zapis algoritmu do jineho.

## Nacrt obsahu

| Zpusob zapisu | Kdy se hodi |
| --- | --- |
| Prirozeny jazyk | Pro prvni navrh a vysvetleni cloveku. |
| Seznam kroku | Pro kratky jednoznacny postup. |
| Diagram | Pro rozhodovani, vetveni a opakovani. |
| Pseudokod | Pro prechod mezi slovnim popisem a programem. |
| Program | Pro spustitelne reseni. |

## Ukazka diagramu

```mermaid
flowchart TD
    A[Start] --> B[Zmer teplotu]
    B --> C{Je teplota nad 25 C?}
    C -- ano --> D[Zobraz slunce]
    C -- ne --> E[Zobraz vločku]
    D --> F[Konec]
    E --> F
```

## Prakticky ukol

Vezmi algoritmus z prvni kapitoly a prepis jej tremi zpusoby: seznamem kroku, diagramem a pseudokodem. Potom zhodnot, ve kterem zapisu se nejlepe hledaji chyby.

## Tahak

- Prirozeny jazyk je srozumitelny, ale muze byt nepresny.
- Diagram dobre ukazuje rozhodovani.
- Pseudokod pomaha premyslet jako programator, ale stale neni vazany na konkretni jazyk.
- Program musi byt presny podle pravidel prostredi, ve kterem ho spoustime.

## Co uz umim

- Umim prevest jednoduchy postup do diagramu.
- Umim vysvetlit, proc muze byt jeden zapis vhodnejsi nez jiny.
- Umim najit nejednoznacny krok v zapisu algoritmu.

## Navaznost na SVP

- Využiva ruzne zpusoby zapisu pracovnich procesu.
- Ruzne zapisy mezi sebou prevadi.
- Hodnoti zapisy z hlediska prehlednosti, srozumitelnosti a jednoznacnosti.
