# João Gabriel Vaz — Portfólio

Portfólio pessoal em Next.js App Router, React, Tailwind CSS 4 e Framer Motion.

## Começar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador. Para gerar a versão de produção, use `npm run build` e depois `npm run start`.

## Estrutura

- `app/layout.tsx`: idioma, metadados e estilos globais.
- `app/page.tsx`: entrada da página inicial.
- `app/data/projects.ts`: cadastro dos projetos (título, resumo, papel, tecnologias, status, período, capa e links).
- `app/components/project-card.tsx`: card com inclinação 3D no hover, brilho que segue o cursor e capas.
- `app/components/portfolio.tsx`: seções do portfólio.
- `app/components/motion.tsx`: componentes reutilizáveis de revelação.
- `app/globals.css`: tema, tipografia, efeitos e acessibilidade de movimento.
- `public/curriculo.pdf`: currículo servido pelo botão de download.
- `public/eu.jpeg`: foto de perfil exibida na seção Sobre.

## Adicionar um projeto

Copie um objeto em `app/data/projects.ts` e preencha os campos. Coloque imagens em `public/projects/<slug>/`.
`featured: true` coloca o projeto na grade principal; `false` o envia para "Outros projetos".
Deixe `status` e `role` vazios até confirmar: o card esconde o que não estiver preenchido.
