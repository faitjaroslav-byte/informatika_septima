# Pracovní list 4 – Swimlane diagram studentské burzy

Swimlane diagram je užitečný všude, kde se na jednom procesu podílí více lidí a systém jim předává informace. V této úloze sleduj, kdo odpovídá za nabídku, bezpečné zveřejnění, domluvu a potvrzení předání.

## Studentský marketplace a swap

Škola chce vytvořit jednoduché místo, kde si studenti mohou nabídnout nebo vyměnit učebnice, sportovní vybavení a drobné školní pomůcky. Nabídky se zveřejňují až po schválení moderátorem. Systém zprostředkovává komunikaci tak, aby studenti nemuseli veřejně uvádět telefonní čísla ani adresy.

### Role

| Role | Za co odpovídá |
| --- | --- |
| Nabízející student | vytvoří nabídku, reaguje na zájem a potvrdí předání |
| Zájemce | vyhledá nabídku, pošle zájem a převezme nebo vymění věc |
| Moderátor | zkontroluje, zda nabídka odpovídá pravidlům školního marketplace |
| Systém | uloží nabídku, předá zprávy, zveřejní schválené položky a zaznamená stav |

### Jak situace obvykle probíhá

Nabízející student vyplní název věci, popis, stav, fotografii a zda ji prodává, nebo nabízí k výměně. Systém nabídku uloží jako čekající na schválení a předá ji moderátorovi. Moderátor ověří, zda jde o povolený typ věci, zda popis není zavádějící a zda nabídka neobsahuje osobní kontaktní údaje. Pokud nabídka nevyhovuje, vrátí ji s poznámkou. Student ji upraví a znovu odešle ke schválení.

Po schválení systém nabídku zveřejní. Zájemce ji najde a odešle přes systém žádost o koupi nebo výměnu. Systém předá zprávu nabízejícímu studentovi. Ten rozhodne, zda nabídku zájemce přijme. Pokud ne, systém o tom zájemce informuje a nabídka zůstane zveřejněná pro další studenty.

Pokud nabízející zájem přijme, systém oběma stranám nabídne bezpečné místo a čas předání ve škole. Studenti si věc předají. Zájemce v systému potvrdí převzetí a nabízející potvrdí, že obdržel domluvenou protihodnotu nebo platbu. Systém pak nabídku označí jako uzavřenou a přestane ji zobrazovat dalším zájemcům.

## Zadání

Vytvoř swimlane diagram se čtyřmi pruhy: **Nabízející student**, **Zájemce**, **Moderátor** a **Systém**.

- Vyznač začátek vytvořením nabídky a konec uzavřením nabídky.
- Zachyť alespoň dvě rozhodnutí: zda moderátor nabídku schválí a zda nabízející přijme zájemce.
- Větve rozhodnutí popiš `Ano` a `Ne`.
- Ukaž, že systém zprostředkovává zprávy a nezastupuje rozhodnutí studentů ani moderátora.
- Při zamítnutí nabídky se vrať k její úpravě. Při odmítnutí zájemce se nabídka nezavírá, ale zůstává dostupná dalším zájemcům.

## Kontrola před odevzdáním

- Je z diagramu jasné, kdo může nabídku schválit a kdo může přijmout zájemce?
- Je vidět, které kroky provádí systém automaticky?
- Je zřejmé, kdy se nabídka znovu upravuje a kdy zůstává zveřejněná?
