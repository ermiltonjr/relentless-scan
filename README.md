# Relentless Scan

Site de leitura de mangá, feito para carregar rápido no celular e no computador.

No ar em <https://relentless-scan.pages.dev>.

## O que o site tem

- **Início:** lista dos mangás disponíveis.
- **Página do mangá:** lista de capítulos.
- **Leitor:** as páginas em sequência, com navegação para o capítulo anterior e o próximo. As 3 primeiras imagens carregam com prioridade, e as demais conforme a rolagem (*lazy loading*).
- **Envio de capítulos:** rotas protegidas por token e um script que envia uma pasta de imagens de uma vez.

Login de leitor, busca, capas e comentários não fazem parte desta primeira versão.

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Site e API | [Astro](https://astro.build), renderizado no servidor |
| Hospedagem | Cloudflare Workers |
| Banco de dados | Cloudflare D1 |
| Imagens | Cloudflare R2, entregues pela rota `/img` |
| Endereço `pages.dev` | Cloudflare Pages, repassando para o Worker (pasta `pages-proxy`) |

## Como rodar

Requer Node, [pnpm](https://pnpm.io) e [Bun](https://bun.sh) (para o script de envio).

Crie o arquivo `.dev.vars` na raiz, com um token à sua escolha:

```
ADMIN_TOKEN=seu_token_local
```

Instale as dependências, crie as tabelas locais e inicie:

```bash
pnpm install
pnpm exec cf d1 migrations apply 14eb3b6c-9d05-423b-aa3d-b5de43c5e238 --local
pnpm dev
```

## Como enviar um capítulo

O mangá precisa existir antes (`POST /api/admin/mangas` com `slug` e `title`).

No seu computador, com `pnpm dev` rodando:

```bash
pnpm upload "pasta/das/imagens" slug-do-manga 1 "Título do capítulo"
```

No site publicado, use o `.env.production` (com o token de produção) e informe o endereço. No PowerShell:

```powershell
$env:SITE_URL = "https://relentless-scan.pages.dev"
bun --env-file=.env.production upload.ts "pasta/das/imagens" slug-do-manga 1 "Título do capítulo"
Remove-Item Env:SITE_URL
```

As páginas são numeradas pela ordem dos nomes dos arquivos.

## Publicação

```bash
pnpm exec cf deploy
```

Na primeira vez, envie também o token com `--secrets-file .env.production`. O repasse em `pages-proxy` só precisa ser publicado de novo se os arquivos dele mudarem.