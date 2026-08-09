# Informatika septima

Webová učebnice informatiky pro septimu / 3. ročník gymnázia. Kurz je zaměřený na základy algoritmizace a programování desky Micro:bit.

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

| Nastaveni | Hodnota |
| --- | --- |
| Repository | `faitjaroslav-byte/informatika_septima` |
| Production branch | `main` |
| Build command | `pip install -r requirements.txt && mkdocs build --strict` |
| Build output directory | `site` |
| Root directory | `/` |
| Python version | `3.12` |

Cloudflare Pages umí MkDocs buildovat přímo z GitHub repozitáře. Po propojení projektu s repozitářem se při každém pushi do větve `main` automaticky vytvoří nová produkční verze.
