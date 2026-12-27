# João Gabriel Vaz · Build Log

Portfólio em PT-BR com Next.js 15 App Router, React, TypeScript, Tailwind CSS 4 e Framer Motion. [Pesquisa](docs/pesquisa.md) · [Plano](docs/plano.md) · [Validação inicial](docs/validacao.md) · [Interações e pendências atuais](docs/interacoes.md)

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

- [Projetos](app/data/projects.ts) — Copie uma entrada e use um `slug` único. A ordem na lista define a numeração dentro dos grupos. O primeiro destaque ocupa a largura toda. Os demais destaques ficam em dupla e os itens com `featured: false` vão para a grade de outros projetos.
- Escreva `summary` em primeira pessoa. `role` descreve a participação individual quando conhecida. `decision` e `detail` explicam o funcionamento na ficha. `note` é a anotação curta de uma composição tipográfica. Omita datas, status e papéis sem confirmação.
- Cada item de `sources` gera um link com destino próprio. Use uma lista vazia quando só houver detalhes locais. As três primeiras tecnologias aparecem no cartão e a lista completa fica na ficha.
- [Perfil](app/data/profile.ts) — Nome, formação e contatos principais. A biografia, a linha do tempo e o telefone ficam em [portfolio.tsx](app/components/portfolio.tsx).
- [Cartões](app/components/project-card.tsx), [diálogos e interações](app/components/motion.tsx), [tema e responsividade](app/globals.css), [escultura](app/components/sculpture.tsx) e [versão estática](app/forma.svg/route.ts) têm responsabilidades separadas.
- [Minha stack](app/components/stack.tsx) usa o campo `stack` de cada projeto. Mantenha a grafia idêntica ao rótulo do ícone. Os SVGs de tecnologias são do [Devicon](https://devicon.dev/) 2.18.0, com [licença MIT](public/stack/LICENSE.txt). Os pictogramas de APIs e serviços são do Lucide.

## Contato

O [formulário](app/components/contact-form.tsx) funciona localmente sem credenciais. Valida nome, e-mail e mensagem, mostra uma revisão editável e permite copiar o texto ou preparar um rascunho no aplicativo de e-mail. É preciso concluir o envio no aplicativo.

Para habilitar o envio direto pela [API do Resend](https://resend.com/docs/api-reference/emails/send-email), defina `RESEND_API_KEY` e `CONTACT_FROM` com uma chave de envio e um remetente de domínio verificado. Use variáveis privadas disponíveis na compilação e na execução do servidor. Para teste local, use `.env.local` fora do Git e reinicie o processo. A página é estática e precisa de nova build ao trocar de modo.

A [ação do servidor](app/send-contact.ts) usa o destinatário do perfil e o contato do visitante como endereço de resposta. Uma aceitação pela API não garante entrega na caixa de entrada. Há validação de campos, um campo oculto contra preenchimento automático e um intervalo de dez segundos entre envios por instância. Esse intervalo é compartilhado por visitantes da mesma instância e não se propaga para outras. Considere limitação persistente de requisições e monitoramento de abuso antes de ativar o envio público.

## Trocar as composições por capturas

Os cinco arquivos antigos `tela.webp` são ilustrativos. Cada cartão tipográfico pode incluir o campo `illustration` com a imagem provisória, identificada na passagem do mouse e na ficha. Não reutilize esses arquivos como prova do produto. Salve apenas capturas reais autorizadas e sem dados sensíveis em `public/projects/<slug>/`, com um nome novo para evitar cache antigo. Troque o campo `cover` do projeto pela estrutura abaixo, substituindo cada marcador pelos valores da captura.

```ts
cover: {
  kind: "capture",
  src: "/projects/<slug>/<arquivo>",
  alt: "<descrição do que a tela demonstra>",
  width: larguraReal,
  height: alturaReal,
},
```

Os cartões percorrem a imagem do topo à base quando há espaço vertical para rolar. A ficha exibe a captura inteira. O jogo mantém a variante `gameplay`, com pôster e MP4 sem áudio. A reprodução automática dura enquanto o ponteiro permanece no cartão. Para toque, teclado e preferência por movimento reduzido, a ficha oferece controles manuais.

O retrato em `public/eu.jpeg` usa o arquivo original com carregamento tardio. Ao atualizar a foto, confira as dimensões no componente e a nitidez em uma tela de alta densidade.

## Compartilhamento

A variável opcional `SITE_URL` recebe a origem pública confirmada, incluindo o protocolo e sem caminho. Defina antes do build. Com a origem configurada, o Next gera canonical, URLs de imagem OG/Twitter, URL de Person e sitemap da página inicial. O arquivo robots também passa a indicar o sitemap. Sem a variável, a prévia mantém a imagem em `/social.png` e omite endereços absolutos do site. O sitemap fica sem entradas. A arte social é gerada em [social.png/route.tsx](app/social.png/route.tsx).

A URL inicial e as âncoras `#inicio`, `#projetos`, `#stack`, `#trajetoria`, `#sobre` e `#contato` permanecem válidas. Cada ficha abre na própria página, sem link independente.
