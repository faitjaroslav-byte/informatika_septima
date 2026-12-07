# Pracovní list 2 – Swimlane diagram školního turnaje

Swimlane diagram ukazuje nejen pořadí činností, ale také **kdo za ně odpovídá**. Každý pruh diagramu proto patří jedné roli. Šipka, která přechází do jiného pruhu, znamená předání informace nebo úkolu jiné roli.

## Organizace školního turnaje

Třída chce po vyučování uspořádat turnaj ve stolním tenise. Organizátor je žák, který akci navrhl. Učitel akci za školu schvaluje. Správce sportoviště ví, zda je prostor volný, a provede rezervaci. Systém představuje školní formulář a e-mail, který umí zveřejnit přihlášku, zaznamenat odpovědi a odeslat potvrzení.

### Role

| Role | Za co odpovídá |
| --- | --- |
| Organizátor | připraví návrh, sleduje přihlášky a sestaví rozpis |
| Učitel | zkontroluje, zda je akce vhodná a může se uskutečnit |
| Správce sportoviště | ověří volný prostor a provede nebo zamítne rezervaci |
| Systém | zveřejní přihlášku, uloží odpovědi a rozešle informace |

### Jak situace obvykle probíhá

Organizátor nejprve navrhne hru, termín, předpokládaný počet účastníků a potřebné vybavení. Návrh pošle učiteli. Učitel zkontroluje, zda termín nekoliduje s jinou školní akcí a zda je návrh bezpečný a přiměřený. Pokud návrh nevyhovuje, vrátí organizátorovi konkrétní připomínku. Organizátor návrh upraví a znovu jej předloží učiteli.

Schválený návrh učitel předá správci sportoviště s žádostí o rezervaci. Správce ověří, zda je v daném čase volná tělocvična nebo jiný vhodný prostor. Je-li prostor obsazený, oznámí to organizátorovi. Organizátor navrhne jiný termín a postup se vrací ke schválení učitelem. Je-li prostor volný, správce jej rezervuje.

Po rezervaci organizátor předá systému název akce, termín a odkaz na přihlášku. Systém přihlášku zveřejní a průběžně zaznamenává odpovědi. Po termínu přihlašování organizátor zkontroluje počet přihlášených. Pokud je jich alespoň osm, sestaví rozpis zápasů. Systém pak účastníkům odešle potvrzení s místem a časem srazu. Pokud je přihlášených méně než osm, organizátor akci zruší a požádá správce o uvolnění rezervace.

## Zadání

Vytvoř swimlane diagram se čtyřmi pruhy: **Organizátor**, **Učitel**, **Správce sportoviště** a **Systém**.

- Vyznač začátek a konec procesu.
- Do správného pruhu vlož jednotlivé činnosti podle toho, kdo je vykonává.
- Vytvoř tři rozhodovací uzly: zda návrh schválit, zda je prostor volný a zda je přihlášeno alespoň osm účastníků.
- Větve rozhodnutí popiš `Ano` a `Ne`.
- Ukaž předání mezi rolemi šipkami, například od učitele ke správci sportoviště.
- Počítej s tím, že proces může skončit dvěma způsoby: turnaj se uskuteční, nebo je zrušen pro malý zájem.

## Kontrola před odevzdáním

- Má každá činnost jasného vykonavatele?
- Je z diagramu vidět, co se stane při neschválení návrhu nebo obsazeném prostoru?
- Vedou šipky při změně termínu zpět k potřebnému kroku?
- Je zřetelně vidět rozdíl mezi tím, co dělá člověk, a tím, co provede systém?
