# João Gabriel Vaz · Build Log

Portfólio em PT-BR com Next.js 15 App Router, React, TypeScript, Tailwind CSS 4 e Framer Motion. [Pesquisa](docs/pesquisa.md) · [Plano](docs/plano.md) · [Validação e pendências](docs/validacao.md)

## Rodar localmente

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para validar a produção, encerre o servidor de desenvolvimento e execute a sequência abaixo. As fontes são baixadas pelo Next durante a compilação.

```sh
npm run lint
npm run build
npm run start
```

## Atualizar o portfólio

- [Projetos](app/data/projects.ts) — Copie uma entrada e use um `slug` único. A ordem na lista define a numeração dentro dos grupos. O primeiro destaque ocupa a largura toda. Os demais destaques ficam em dupla e os itens com `featured: false` vão para o índice.
- Escreva `summary` em primeira pessoa. `role` descreve a participação individual quando conhecida. `decision` e `detail` explicam o funcionamento na ficha. `note` é a anotação curta de uma composição tipográfica. Omita datas, status e papéis sem confirmação.
- Cada item de `sources` gera um link com destino próprio. Use uma lista vazia quando só houver detalhes locais. As três primeiras tecnologias aparecem no cartão e a lista completa fica na ficha.
- [Perfil](app/data/profile.ts) — Nome, formação e contatos principais. A biografia, a linha do tempo e o telefone ficam em [portfolio.tsx](app/components/portfolio.tsx).
- [Cartões](app/components/project-card.tsx), [diálogos e interações](app/components/motion.tsx), [tema e responsividade](app/globals.css) e [arte de abertura](app/forma.svg/route.ts) têm responsabilidades separadas.

## Trocar as composições por capturas

Os cinco arquivos antigos `tela.webp` são ilustrativos e continuam fora da interface. Não reutilize esses arquivos como prova do produto. Salve apenas capturas reais autorizadas e sem dados sensíveis em `public/projects/<slug>/`, com um nome novo para evitar cache antigo. Troque o campo `cover` do projeto pela estrutura abaixo, substituindo cada marcador pelos valores da captura.

```ts
cover: {
  kind: "capture",
  src: "/projects/<slug>/<arquivo>",
  alt: "<descrição do que a tela demonstra>",
  width: larguraReal,
  height: alturaReal,
},
```

O cartão recorta a imagem a partir do topo. A ficha exibe a captura inteira. Nos três itens do índice a imagem só aparece na ficha. O jogo mantém a variante `gameplay`, com pôster e MP4 sem áudio. O vídeo entra no documento quando a ficha abre e aguarda reprodução manual.

## Compartilhamento

A variável opcional `SITE_URL` recebe a origem pública confirmada, incluindo o protocolo e sem caminho. Defina antes do build. Com a origem configurada, o Next gera canonical, URLs de imagem OG/Twitter, URL de Person e sitemap da página inicial. O arquivo robots também passa a indicar o sitemap. Sem a variável, a prévia mantém a imagem em `/social.png` e omite endereços absolutos do site. O sitemap fica sem entradas. A arte social é gerada em [social.png/route.tsx](app/social.png/route.tsx).

A URL inicial e as âncoras `#inicio`, `#projetos`, `#trajetoria`, `#sobre` e `#contato` permanecem válidas. Cada ficha abre na própria página, sem link independente.
