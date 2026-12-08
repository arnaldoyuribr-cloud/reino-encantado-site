# Reino Encantado Montessori — site

Site institucional da escola de Educação Infantil Montessori Reino Encantado (Nova Mutum - MT).
Página estática (HTML, CSS e JS puros), sem build.

## Publicar
Projeto ligado à Vercel: cada commit na branch `main` republica o site sozinho.
Configuração na Vercel: Application Preset **Other**, Root Directory `./`, sem comando de build.

## Estrutura
- `index.html` — página única (CSS de cada seção junto da seção)
- `assets/js/main.js` — abertura animada, menu, animações ao rolar, mapa sob demanda e formulário → WhatsApp
- `assets/img/` — fotos em WebP, logo (`logo-reino.svg`) e castelo (`castelo.svg`)
- `assets/fonts/` — Fredoka e Nunito (auto-hospedadas)
- `vercel.json` — cache longo para `/assets` e cabeçalhos de segurança

## Trocar WhatsApp
- Número: constante `WHATS` em `assets/js/main.js` e os links `https://wa.me/5565999754546` no `index.html`.
- Mensagens prontas: parâmetro `?text=` de cada link `wa.me` no `index.html`.
