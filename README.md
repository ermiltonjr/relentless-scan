# Relentless Scan

Site de leitura de mangá, feito para carregar rápido no celular e no computador.

> Projeto em desenvolvimento. As funcionalidades abaixo são o que está planejado.

## O que o site vai ter

- **Início:** lista dos mangás disponíveis.
- **Página do mangá:** lista de capítulos.
- **Leitor:** as páginas em sequência, com navegação para o capítulo anterior e o próximo. As 3 primeiras imagens carregam com prioridade, e as demais conforme a rolagem (*lazy loading*).
- **Envio de capítulos:** rotas protegidas por token e um script que envia uma pasta de imagens de uma vez.

Login de leitor, busca e comentários não fazem parte desta primeira versão.

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Site e API | [Astro](https://astro.build), renderizado no servidor |
| Hospedagem | Cloudflare Workers |
| Banco de dados | Cloudflare D1 |
| Imagens | Cloudflare R2 |

## Como rodar

Requer Node 22.23.4 ou mais recente e [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

## Andamento

- [ ] Projeto base com Astro e Cloudflare
- [ ] Banco e armazenamento locais
- [ ] Página inicial e página do mangá
- [ ] Rotas de cadastro protegidas
- [ ] Envio de imagens
- [ ] Leitor
- [ ] Visual
- [ ] Publicação
