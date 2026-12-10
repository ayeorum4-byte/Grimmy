# Grimório (Grimmy)

App de grimório pessoal em um único `index.html` (sem servidor). Para publicar no Netlify, arraste a pasta com o `index.html`.

- `index.html`: versão pronta (v4 + mapa astral).
- `src/`: fontes. `python3 src/patch.py` monta `out.*` e `python3 build.py` gera `dist/index.html`. Os caminhos nos scripts são absolutos (`/home/claude/v4/`), ajuste se mover.
- `tests/`: testes (Playwright e Node).

Dados ficam só no navegador de quem usa (localStorage, fotos em IndexedDB). Não há conta nem login.

Efemérides: [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT, Don Cross), embutida em `src/astronomy.min.js`.
