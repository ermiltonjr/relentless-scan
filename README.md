# Relentless Scan

Site de leitura de mangá, feito para carregar rápido no celular e no computador.

No ar em <https://relentless-scan.pages.dev>.

## O que o site tem

- **Início:** capas dos mangás disponíveis, com o último capítulo de cada um.
- **Página do mangá:** capa, descrição, botão para começar a ler e lista de capítulos.
- **Leitor:** as páginas em sequência, com navegação para o capítulo anterior e o próximo, no topo e no fim. As 3 primeiras imagens carregam com prioridade, e as demais conforme a rolagem (*lazy loading*).
- **Envio de capítulos:** rotas protegidas por token e um script que envia uma pasta de imagens de uma vez.

Login de leitor, busca, comentários e edição de um mangá já cadastrado não fazem parte desta primeira versão.

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Site e API | [Astro](https://astro.build), renderizado no servidor |
| Hospedagem | Cloudflare Workers |
| Banco de dados | Cloudflare D1 |
| Imagens | Cloudflare R2, entregues pela rota `/img` |
| Endereço `pages.dev` | Cloudflare Pages, repassando para o Worker (pasta `pages-proxy`) |

