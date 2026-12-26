# Build Log · Plano para aprovação

**Escolha central** — Abrir com o sistema que João construiu para a SciTec Jr. e deixar à vista uma decisão de engenharia. O Leads vem em seguida como exemplo de evolução de software existente. O jogo fecha o trio com uma demonstração real. Os outros três projetos têm espaço próprio em um índice compacto.

As referências numeradas remetem à [pesquisa e ao diagnóstico](pesquisa.md). Este documento propõe a Fase 3. Nenhuma tela do site foi alterada.

## 1. A assinatura de João

A página vai se parecer com uma publicação técnica pessoal. Uma margem estreita carrega o número da entrada. Uma linha vermelha curta liga esse número a uma anotação de João. Cada anotação registra uma decisão que muda o comportamento do software. No celular, a margem vira uma linha acima do título. A numeração segue a ordem de leitura e dispensa datas ou histórico fictícios.

O primeiro registro é sobre **quem pode fazer o quê**. O segundo, **como escolher quem contatar**. O terceiro, **a pausa da arena durante a escolha de elementos**. Esse é o ritmo do Build Log. A assinatura continua reconhecível em uma captura estática ou com movimento reduzido.

### Esboço de leitura no desktop

```text
JGV  /  Build Log                Projetos   Trajetória   Sobre   Contato

João Gabriel Vaz                                  São José dos Campos, SP
Engenharia de software                            UNIFESP
[frase sobre o sistema e a integração]            Técnico em Desenvolvimento de Sistemas

[Ver projetos ↓]    Currículo (PDF)    GitHub    LinkedIn
─────────────────────────────────────────────────────────────────────────
Projetos selecionados
01 ──  SciTec OS                              Decisão de engenharia
       [contribuição + tecnologias]           A tela e o servidor consultam
       [Ver detalhes]  [Código ↗]             a mesma regra de acesso.
       [captura real ampla, quando autorizada]

02 ──  B2B Leads Manager                      03 ──  COVID SURVIVOR
       [integração e qualificação]                   [pôster real e gameplay]
       [ações]                                       [ações]
─────────────────────────────────────────────────────────────────────────
Outros projetos       Bit-AI           Portal SUS           Voidware
```

No desktop, testar a 1366 × 768 se aparecem nome, formação, ações e a primeira decisão. Em 390 × 844, priorizar nome, frase, formação, projetos e currículo antes da primeira rolagem. Sem altura mínima de tela cheia. Em 320 px ou com zoom, deixar o texto crescer. O esboço descreve ordem e proporção, sem prometer uma dobra fixa.

## 2. Arquitetura e texto da página

Preservar a rota inicial e os cinco fragmentos existentes. O menu usa palavras que também funcionam lidas fora da página. As ações externas mantêm seu destino explícito. Referências 01–04, 08, 10, 11 e 13.

### Abertura · `#inicio`

**João Gabriel Vaz**

Engenharia de software · Estudante da UNIFESP · Técnico em Desenvolvimento de Sistemas

> Criei o SciTec OS para organizar o trabalho das diretorias da SciTec Jr. Também integrei ao sistema uma ferramenta de prospecção e usei IA para pontuar oportunidades de negócio.

**Ações** — “Ver projetos” leva a `#projetos`. “Baixar currículo (PDF)” mantém o arquivo atual. GitHub, LinkedIn e Contato permanecem a um clique. Exibir São José dos Campos, SP em texto secundário. Retirar o comando de terminal fictício, o ponto pulsante e o sufixo decorativo “.dev”. O nome completo fica legível desde a primeira pintura.

### Seleção e índice · `#projetos`

“Projetos selecionados” abre o conjunto principal. A primeira entrada ocupa a largura disponível. A dupla seguinte dá pesos semelhantes à integração e ao jogo. No celular, manter a sequência 01, 02, 03. “Outros projetos” reúne três linhas com título, contribuição resumida, tecnologias e ações. Em qualquer tamanho, o resumo conta o suficiente para entender o papel de João sem abrir a ficha.

Mostrar ano apenas onde já existe no cadastro, hoje 2026 nos três destaques. Nenhum dos seis tem status confirmado. A autoria integral descreve escopo e não determina se o projeto foi concluído. As tecnologias associadas ao projeto não equivalem a experiência individual em cada componente.

### Experiência e formação · `#trajetoria`

- **SciTec Jr. · Assessor de Negócios** — “Converso com clientes, levanto requisitos e desenvolvo soluções em equipe nas áreas de Tecnologia e Software e de Dados e Inteligência.” Sem inferir data de início ou cargo de engenharia.
- **Universidade Federal de São Paulo (UNIFESP)** — “Bacharelado Interdisciplinar em Ciências e suas Tecnologias, com foco em Ciência da Computação. Conclusão prevista para 2029.”
- **ETEC Pindamonhangaba · 2023–2025** — “Técnico em Desenvolvimento de Sistemas. Meu trabalho de conclusão de curso foi o Bit-AI.”

### Sobre · `#sobre`

> Sou de São José dos Campos. Na SciTec Jr., uma parte do meu trabalho é ouvir o que o cliente precisa. A outra é traduzir isso em decisões de software. No SciTec OS, uma dessas decisões foi definir como cada diretoria acessa suas ferramentas.
>
> Gosto de trabalhar no back-end e de aplicar IA a tarefas específicas, como qualificar contatos comerciais. Também me interesso por cibersegurança, especialmente por controle de acesso.

Manter o retrato original em preto e branco e os idiomas do contexto. A faixa automática dá lugar a uma lista estática que conecta ferramentas às entradas, por exemplo “TypeScript e PostgreSQL · SciTec OS”, “Unity e C# · COVID SURVIVOR” e “React e APIs REST · Bit-AI”. Java e Spring Boot entram como interesses de back-end. Evitar repetir todas as tecnologias do currículo.

### Contato · `#contato`

> Quer conversar sobre um dos projetos ou uma oportunidade em desenvolvimento?

Exibir o endereço de e-mail já cadastrado como link, com “Copiar e-mail” ao lado. Manter GitHub, LinkedIn, currículo e o contato telefônico existente. Usar “E-mail copiado” ou “Selecione o endereço para copiar” conforme o resultado. Referência 06.

### Inglês

Recomendo PT-BR no primeiro lançamento. A trajetória e os exemplos de candidatura têm contexto brasileiro. Uma rota em inglês exigiria revisão de todas as fichas, metadados e navegação. Evitar um seletor parcial. Para futuras candidaturas internacionais, a abertura poderia ficar assim.

> **João Gabriel Vaz**
> Software engineering · UNIFESP student · Technical diploma in Systems Development
>
> I built SciTec OS to help teams at SciTec Jr. manage their workflows. I also integrated an existing prospecting tool and added AI-assisted lead scoring.

## 3. Texto dos cartões e detalhes

A frase do cartão identifica a contribuição. O modal começa pelo nome, a contribuição e a mídia disponível. Em seguida vêm a decisão técnica, o comportamento observável e a pilha completa do [cadastro](../app/data/projects.ts). Evitar repetir o mesmo parágrafo nos dois níveis. As notas de produção e os TODOs ficam fora da interface.

### 01 · SciTec OS

**Cartão** — “Desenvolvi todo o sistema interno da SciTec Jr. Cada diretoria acompanha seus processos por etapas, com permissões verificadas no servidor.”

**Nota à margem** — “A tela e o servidor consultam a mesma regra de acesso.”

**Detalhe · Como o servidor verifica o acesso**

> Cada diretoria tem processos e ferramentas próprios. Organizei o trabalho em quadros com etapas configuráveis e centralizei as regras de acesso. A interface consulta essas regras para exibir as ações disponíveis. Quando alguém faz uma solicitação, o servidor também verifica a permissão.

**Ficha** — Next.js, TypeScript, Prisma, PostgreSQL, Auth.js e Tailwind. [Ver código do SciTec OS](https://github.com/brinelso/Sistema-de-controle-interno). O texto usa apenas o comportamento já descrito publicamente.

### 02 · B2B Leads Manager

**Cartão** — “Integrei o Leads Manager ao SciTec OS e acrescentei uma etapa de IA para qualificar e pontuar possíveis clientes.”

**Nota à margem** — “A busca por comércios já existia. A pontuação ajuda a decidir com quem falar primeiro.”

**Detalhe · Da busca à triagem**

> A ferramenta original encontra comércios por região e analisa seus sites. No SciTec OS, a equipe pode consultar a lista por pontuação, abrir a ficha de uma empresa e encaminhá-la para triagem. Integrei esse fluxo ao sistema e adicionei a opção de usar IA na qualificação dos contatos.

**Ficha** — Python, pandas, Overpass API e Nominatim na [ferramenta de origem](https://github.com/brinelso/Projeto-Lead-Manager). Identificar a [integração no SciTec OS](https://github.com/brinelso/Sistema-de-controle-interno) separadamente. Evitar atribuir ao João o pipeline original, afirmar que toda pontuação depende da IA ou prometer aumento de conversão.

### 03 · COVID SURVIVOR

**Cartão** — “Criei o jogo inteiro em Unity. Você controla um médico, combina elementos e enfrenta cinco chefes em busca dos vinte pergaminhos da cura.”

**Nota à margem** — “Quando você sobe de nível, a arena para. É hora de escolher um elemento.”

**Detalhe · O que muda a cada escolha**

> A vacina dispara sozinha contra o vírus mais próximo. Ao subir de nível, você escolhe um elemento que substitui o disparo inicial. Depois, dá para combinar até três elementos. Uma das situações que o roteiro de testes propõe é alinhar dois inimigos para conferir se a rajada de Água e Fogo atinge o segundo.

**Ficha** — Projeto de faculdade · Unity, C# e game design. “Ver gameplay”, [Ver código](https://github.com/brinelso/COVID_SURVIVOR) e [Ler roteiro de testes](https://github.com/brinelso/COVID_SURVIVOR/blob/main/docs/testes.md). Não presumir que o clipe atual mostra essa combinação.

### Outros projetos

| Projeto | Texto da linha | Texto adicional no detalhe | Tecnologias e destino |
| --- | --- | --- | --- |
| Bit-AI | “No meu TCC, trabalhei na interface, na autenticação e no banco de dados de uma aplicação que gera conteúdo com IA.” | “Modelei as relações entre os dados e integrei a interface às APIs REST. O fluxo reúne acesso à conta e geração de conteúdo na mesma aplicação.” | React, Node.js, MySQL, Firebase · [Código](https://github.com/pedrohkf/BIT-AI) |
| Portal SUS | “Adaptei o protótipo de um hackathon para demonstrar a navegação sem depender do back-end.” | “Trabalhei na prototipação, corrigi importações e preparei o fluxo de seleção de portais. A demonstração permite percorrer as opções de acesso aos serviços.” | React · Somente detalhe local. Identificar como protótipo de hackathon. |
| Voidware | “No programa trainee da SciTec Jr., participei de um projeto em equipe para simular uma loja de periféricos.” | “A loja reúne nove produtos em três categorias. O carrinho usa sessionStorage para manter os itens durante a navegação na mesma aba. A compra é simulada.” | HTML5, JavaScript, Express.js, API REST · [Código da equipe](https://github.com/guvmancilha-debug/Site_treinamento_Scitec). TODO confirmar a tarefa de João antes de atribuir uma funcionalidade. |

## 4. Mídia real e plano de captura

**Inventário** — Só o jogo tem gameplay e pôster reais no clone. As outras cinco imagens `tela.webp` estão identificadas como ilustrativas no cadastro. Na Fase 3, marcar a origem no dado de cada capa e impedir que ilustrações apareçam como captura, inclusive em OG. Até a troca, a entrada funciona como peça tipográfica com título, nota e link. Não publicar uma caixa vazia nem uma interface simulada. Se houver necessidade de mostrar uma ilustração em revisão, incluir “Prévia ilustrativa” como legenda visível e no alt.

| Projeto | Ativo e pendência | Enquadramento e sequência sugeridos |
| --- | --- | --- |
| SciTec OS | **TODO prioritário** · trocar ilustração e obter autorização da SciTec Jr. | Captura ampla do quadro com etapas legíveis em ambiente de demonstração. Se permitido, gravar a mudança de etapa de um cartão. Evitar identificação de pessoas, clientes, valores e regras internas. |
| B2B Leads Manager | **TODO prioritário** · trocar ilustração por captura da versão integrada autorizada | Mostrar lista ordenada e ficha aberta com pontuação. Em vídeo opcional, abrir a ficha e seguir para triagem. Ocultar nomes, endereços e contatos. Não simular resultados da IA. |
| COVID SURVIVOR | Manter `gameplay-poster.webp` de 1280 × 800 e `gameplay.mp4`, ambos em [public/projects/covid-survivor](../public/projects/covid-survivor/). | Preservar o HUD e o chefe no recorte 16:10. Se surgir uma segunda gravação, mostrar a transição entre combate, escolha e nova magia. Conferir o quadro antes de fechar o alt. |
| Bit-AI | **TODO** · trocar ilustração | Uma tela da aplicação com pedido de conteúdo e resposta. Vídeo opcional da solicitação até a saída. Remover dados de conta e entradas particulares. |
| Portal SUS | **TODO** · trocar ilustração | Capturar a seleção de portais do protótipo e a tela seguinte. Se houver gravação, demonstrar a navegação local com dados de teste. |
| Voidware | **TODO** · trocar ilustração | Capturar produto e carrinho na aplicação real do grupo. Opcionalmente mostrar o item mantido ao trocar de página na mesma aba. Indicar que a compra é simulada. |

Para os originais, preferir PNG/WebP à resolução nativa e clipes curtos de uma ação, sem trilha. Guardar originais sensíveis fora do repositório. Só os derivados previamente autorizados e revisados devem ir para `public/projects/<slug>/`. Os arquivos presentes no clone somam 898.989 bytes de MP4 e 45.112 bytes de pôster, medidos em disco. Isso não mede transferência na primeira visita.

## 5. Sistema visual e comportamento

### Tipografia, grade e cor

| Elemento | Especificação proposta | Critério de revisão |
| --- | --- | --- |
| Nome | Space Grotesk 700, `clamp(3rem, 8.5vw, 8.5rem)`, entrelinha 0,98 e espaçamento −0,055 em | Aceitar duas linhas e ajustar a quebra junto ao sobrenome. Conferir acentos e zoom sem corte. |
| Seções e projetos | Space Grotesk 600, seções de 32 a 56 px, projetos de 24 a 40 px | A contribuição vem logo após o nome do projeto. Evitar blocos em caixa alta. |
| Leitura e notas | Corpo de 16 a 20 px, entrelinha 1,55 e 55–68 caracteres por linha. JetBrains Mono de 13 a 14 px para índices e metadados | Reservar a mono a trechos breves. Usar rem no código. Não esconder tecnologias com reticências. |
| Grade | Máximo de 1280 px, 12 colunas no desktop, 6 no tablet e 4 no celular. Margens externas de 20, 32 e 64 px conforme a largura disponível | Mudar para uma coluna de cartões quando duas colunas prejudicarem a leitura. Sem rolagem horizontal. |
| Espaço | Escala de 4, 8, 12, 16, 24, 32, 48, 72 e 112 px | 12–16 entre título e resumo, 24–32 entre grupos, 72–112 entre seções. |
| Tema | Fundo `#0b0b0a`, painel `#121211`, papel `#f2efe9`, apoio `#b5b1aa`, destaque `#e63a2e` e interação `#ff5a4e` | Vermelho forte para traço e botão com texto escuro. Vermelho claro para link sobre painel. Sublinhar links no corpo. Ver [contraste calculado](pesquisa.md). |

O retrato em proporção 4:5 permanece na bio. Preservar as cores originais do software nas capturas. A moldura, os títulos e as legendas mantêm o tema mesmo se um produto usar outra paleta. Sem gradientes decorativos de cada aplicação competindo com o vermelho.

### Movimento e acessibilidade

As durações são pontos de partida próprios para teste. As interações seguem as decisões 01, 02, 05 e 06 da pesquisa.

| Gesto | Resposta proposta | Teclado, toque e movimento reduzido |
| --- | --- | --- |
| Abrir a página ou chegar a uma seção | O traço de margem cresce em 240 ms. Títulos, texto e ações já estão visíveis. | Sem deslocar o texto ou depender de JavaScript para o nome e as provas essenciais. Traço estático com redução. |
| Passar o ponteiro por uma capa real | Só a moldura inclina até 2° por eixo. Retorno suave por mola, sem reflexo que siga o mouse. Textos e botões ficam fixos. | Usar apenas com hover real e ponteiro fino. Foco com anel externo de 3 px e realce do rótulo. Em toque, uma ação por toque. |
| Abrir detalhes | Diálogo de até 820 px, fundo escurecido e entrada de 160 ms com deslocamento de 6 px. No celular, usar a altura disponível e rolagem interna. | Botão “Ver detalhes de [nome]”, título associado, foco inicial no título, fundo inerte, Tab e Shift+Tab contidos, Esc e botão “Fechar” visível. Devolver foco e posição ao fechar. Sem transição com redução. |
| Ver gameplay | Pôster até o acionamento. Controles de reprodução, pausa e tela cheia quando disponível. Pausar ao fechar. | Acesso por Enter, Espaço ou toque. Descrição textual do que ocorre no clipe e legendas se houver fala. Sem autoplay. |
| Copiar e-mail | Confirmação curta no lugar da ação, sem deslocar a página. | Anúncio por região de status, endereço sempre selecionável. |

Usar Framer Motion nos elementos interativos, `MotionConfig reducedMotion="user"` e `useReducedMotion` também para efeitos que permanecem ativos por padrão. No CSS, retirar transformações, transições e rolagem suave sob `prefers-reduced-motion: reduce`. Prever controles de pelo menos 44 × 44 px, link de salto, ordem de foco igual à visual, um H1 e subtítulos em sequência. Evitar envolver um botão de detalhes e um link de código na mesma âncora.

## 6. Execução após o OK

| Ordem | Impacto e escopo de cada commit local | Como aceitar |
| --- | --- | --- |
| P0 · 1 | **Credibilidade.** Ampliar `app/data/projects.ts` com decisão, detalhe, origem da mídia e links rotulados. Aplicar a nova seleção e os textos. | Três destaques, três itens no índice. Sem status inferidos, telas ilustrativas expostas, métricas ou links inventados. |
| P0 · 2 | **Primeira leitura.** Reorganizar `portfolio.tsx` e `globals.css`, com conteúdo estático no servidor e apenas os controles necessários no cliente. | Abertura legível com JS desativado, âncoras preservadas, currículo acessível e sem corte em 320, 390, 768, 1366 e 1440 px. |
| P0 · 3 | **Prova acessível.** Criar o diálogo reutilizável, atualizar `project-card.tsx`, retrato e reprodução do jogo. | Os seis detalhes abrem e fecham por teclado. Repositórios continuam acessíveis por link direto. Portal SUS não recebe URL fictícia. |
| P1 · 4 | **Identidade.** Refinar `motion.tsx`, estados de foco, inclinação, notas e confirmação de cópia. | Mesma informação em toque e teclado. Conferir redução de movimento e zoom de 200%, inclusive dentro do modal. |
| P1 · 5 | **Carregamento.** Manter as duas famílias via next/font. Usar next/image, dimensões, recortes e sizes por posição. Comparar WebP e AVIF. | Verificar a imagem escolhida no celular. Priorizar apenas a mídia que de fato for LCP. MP4 com preload none e fonte atribuída ao acionar. Inspecionar rede e mudanças de layout. |
| P1 · 6 | **Compartilhamento.** Atualizar metadata, canonical, OG/Twitter, sitemap e JSON-LD Person. | Validar HTML gerado, imagem, links e JSON-LD. Usar apenas a origem pública confirmada. |
| P1 · 7 | **Qualidade.** Configurar lint reproduzível e registrar as medições e correções finais. | Build, lint e relatórios reais, além da inspeção manual descrita abaixo. |

**Metadados propostos**

- Título — “João Gabriel Vaz | Engenharia de software e IA aplicada”.
- Descrição — “Estudante da UNIFESP e técnico em Desenvolvimento de Sistemas. Conheça o SciTec OS, a integração do Leads Manager e o jogo COVID SURVIVOR.”
- Imagem social — 1200 × 630, nome, área e traço vermelho da margem com “01 · SciTec OS”. Sem telas internas. Alt correspondente em português. Usar `pt_BR` e cartão grande no Twitter.
- Person — nome, URL confirmada, perfis GitHub e LinkedIn, formação com descrição precisa. Omitir telefone e dados extras do JSON-LD. Sitemap só para páginas públicas reais. Âncoras e modais não viram URLs independentes. O custo dessa escolha é que o modal não terá link direto próprio.

**Protocolo de medição** — O lockfile fixa Next 15.5.27. Há script `next lint` sem configuração ou dependências diretas de ESLint. Preparar [ESLint compatível com Next 15](https://nextjs.org/docs/15/app/api-reference/config/eslint) para execução não interativa. Medir a base antes das mudanças de interface e repetir após as correções com o mesmo ambiente local. Executar `npm ci`, `npm run lint`, `npm run build` e `npm run start`. Se a base falhar, registrar a causa e distinguir a correção de configuração das demais mudanças.

Rodar Lighthouse na página inicial da build de produção, com três execuções a frio por perfil, mobile e desktop. Anexar HTML/JSON e tabela com valores de cada execução, mediana por categoria, ambiente, versões, commit e URL local. Meta de pelo menos 95 em desempenho, acessibilidade, boas práticas e SEO para cada perfil. Reportar variações e qualquer valor abaixo da meta. Registrar LCP, CLS e TBT de laboratório. Não atribuir INP de campo a esse teste. Conferir separadamente teclado, VoiceOver, foco, vídeo, recortes, redução de movimento e links. **Nenhum resultado foi medido nesta fase.**

## 7. Pendências e riscos

| Prioridade | O que depende de João | Como proceder se faltar |
| --- | --- | --- |
| Alta | **TODO** confirmar autorização para mostrar SciTec OS e Leads e fornecer as duas capturas sanitizadas, se permitido. | Usar as notas técnicas baseadas nos repositórios públicos. Nada de imagens internas. |
| Alta para SEO | **TODO** informar a URL pública canônica que deve aparecer ao compartilhar. | Manter pendentes canonical absoluto, URLs sociais absolutas, sitemap final e URL de Person. Nada de domínio presumido ou mudança na Vercel. |
| Média | **TODO** enviar capturas reais de Bit-AI, Portal SUS e Voidware. Informar a parte individual no Voidware. | Índice textual, crédito à equipe e detalhe sem imagem. |
| Média | **TODO** indicar, se disponível, um exemplo autorizado da análise por IA e como a equipe avaliou a pontuação. | Relatar a tarefa e a saída. Não afirmar precisão, economia de tempo ou impacto em vendas. |
| Opcional | **TODO** fornecer link público do Portal SUS ou demos existentes, status e períodos ausentes apenas se quiser exibi-los. | Omitir campos vazios. Preservar os cinco repositórios atuais. |

**Limites da aprovação** — O OK autoriza a implementação local em `codex/upgrade-portfolio`. Não inclui push, abertura de PR, publicação ou alteração na Vercel. O material em `docs/contexto/` fica local. Nenhuma pendência de imagem impede a implementação tipográfica.
