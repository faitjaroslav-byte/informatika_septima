# Informatika 3.AJ - Algoritimizace a Micro:bit

Webová učebnice informatiky pro 3.AJ / 3. ročník gymnázia. Kurz je zaměřený na základy algoritimizace a programování desky Micro:bit.

## Projekty a pracovní listy

Doplňkové dokumenty pro výuku jsou uložené v [teaching-materials/](teaching-materials/README.md). Vánoční show má samostatný pracovní list pro studenty a metodiku pro učitele; miniprojekty obsahují obě části v jednom dokumentu.

## Lokální spuštění

```bash
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/mkdocs serve
```

## Build

```bash
.venv/bin/mkdocs build --strict
```

Výstup se generuje do složky `site/`.

## Cloudflare Pages

Projekt je připravený pro nasazení jako statický MkDocs web na Cloudflare Pages.

| Nastavení | Hodnota |
| --- | --- |
| Repository | `faitjaroslav-byte/informatika_septima` |
| Production branch | `main` |
| Build command | `pip install -r requirements.txt && mkdocs build --strict` |
| Build output directory | `site` |
| Root directory | `/` |
| Python version | `3.12` |

Produkční web je chráněný pomocí Cloudflare Pages Functions middleware. V Cloudflare Pages musí být nastavené proměnné prostředí:

| Proměnná | Význam |
| --- | --- |
| `BASIC_USER` | Přihlašovací jméno pro Basic Auth. |
| `BASIC_PASS` | Heslo pro Basic Auth. |

Cloudflare Pages umí MkDocs buildovat přímo z GitHub repozitáře. Po propojení projektu s repozitářem se při každém pushi do větve `main` automaticky vytvoří nová produkční verze.
