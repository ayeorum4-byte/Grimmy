# Grimório (Grimmy)

App de grimório pessoal em um único `index.html` (sem servidor). Publicação: o Netlify liga neste repositório (branch `main`) e publica a pasta `site` a cada atualização.

- `site/index.html`: versão pronta, é a única coisa que o Netlify publica (ver `netlify.toml`).
- `src/`: fontes. `python3 src/patch.py` monta `out.*` e `python3 build.py` gera `dist/index.html`. Os caminhos nos scripts são absolutos (`/home/claude/v4/`), ajuste se mover.
- `tests/`: testes (Playwright e Node).

Dados ficam só no navegador de quem usa (localStorage, fotos em IndexedDB). Não há conta nem login.

Efemérides: [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT, Don Cross), embutida em `src/astronomy.min.js`.
