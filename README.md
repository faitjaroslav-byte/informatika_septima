# Informatika septima

Webova ucebnice informatiky pro septimu / 3. rocnik gymnazia. Kurz je zamereny na zaklady algoritmizace a programovani desky Micro:bit.

## Lokalni spusteni

```bash
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/mkdocs serve
```

## Build

```bash
.venv/bin/mkdocs build --strict
```

Vystup se generuje do slozky `site/`.

## Cloudflare Pages

Projekt je pripraveny pro nasazeni jako staticky MkDocs web na Cloudflare Pages.

| Nastaveni | Hodnota |
| --- | --- |
| Repository | `faitjaroslav-byte/informatika_septima` |
| Production branch | `main` |
| Build command | `pip install -r requirements.txt && mkdocs build --strict` |
| Build output directory | `site` |
| Root directory | `/` |
| Python version | `3.12` |

Cloudflare Pages umi MkDocs buildovat primo z GitHub repozitare. Po propojeni projektu s repozitarem se pri kazdem pushi do vetve `main` automaticky vytvori nova produkcni verze.
