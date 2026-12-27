# Build Log · Pesquisa e decisões de design

**Recomendação** — Abrir com João e uma escolha de engenharia que ele possa explicar em entrevista. No SciTec OS, a interface e o servidor consultam a mesma regra de acesso. Isso dá ao visitante um motivo concreto para abrir o primeiro projeto. Logo abaixo, o Leads mostra a evolução de uma ferramenta existente e o jogo mostra autoria de ponta a ponta.

A base é o [main após o PR 3](https://github.com/brinelso/Portifolio/commit/1663111333aa524864d4485389b174885cf0ab35), o contexto local de João, [os dados dos seis projetos](../app/data/projects.ts) e as confirmações de autoria nesta conversa. A tradução das escolhas em texto e interface está no [plano](plano.md).

## 1. Treze referências, treze decisões

Comparei páginas pessoais de quem constrói software, incluindo portfólios editoriais organizados em torno de artigos, projetos e ferramentas. Examinei conteúdo, títulos, controles e destinos públicos. Em Pedro Kaufmann, também testei a página no navegador com ponteiro e teclado. As outras leituras são estruturais. Nenhuma nota de desempenho ou conformidade foi atribuída a terceiros.

Cada linha especifica uma adaptação. Os números são referências de pesquisa para o plano. O preto, o branco, o vermelho, a foto e as fontes vêm do próprio portfólio. Os exemplos externos não fornecem arquivos, textos, layouts, curvas de animação ou cores.

| Ref. e observação | Princípio e motivo | Como João faz diferente |
| --- | --- | --- |
| 01 · [Pedro Kaufmann](https://pedro-kaufmann.vercel.app/) — Nome grande, teclado 3D e grade de capas. Em Acena.art a imagem rolou sob o ponteiro. O clique abriu detalhes e Esc devolveu o foco ao cartão. | A prévia dá uma pista e o detalhe preserva o lugar de leitura. O objeto de abertura cria memória visual. | A assinatura será uma margem de anotações numeradas. A primeira traz a decisão sobre permissões. A capa pode inclinar levemente como previsto no contexto de João. A captura fica legível e só o visitante controla a leitura ampliada. Sem teclado 3D, cursor personalizado ou reprodução da rolagem de Pedro. |
| 02 · [Brittany Chiang](https://brittanychiang.com/) — Nome, especialidade e frase curta. Há salto para conteúdo e distinção entre projetos e arquivo. | A hierarquia permite entender o perfil e escolher a profundidade. Quem usa teclado também pode pular a navegação. | Abrir com formação e uma entrega da SciTec Jr. Oferecer “Pular para projetos”. Três entradas de destaque e três linhas menores na mesma página, sem replicar a composição da referência. |
| 03 · [Emil Kowalski](https://emilkowal.ski/) — Cada ferramenta recebe uma descrição curta. Textos sobre a construção de componentes aparecem à parte. | Separar utilidade de processo reduz o custo de comparar projetos e recompensa quem quer investigar. | A frase de João começa com sua ação. O detalhe traz uma única decisão verificável, como a pausa da arena na escolha de um elemento, no lugar de uma seção de artigos. |
| 04 · [Tania Rascia](https://www.taniarascia.com/) — Linha do tempo curta com mudanças de trajetória e atalho para currículo. | Marcos concretos humanizam a biografia e conectam períodos a trabalho. | Relacionar ETEC ao Bit-AI, faculdade ao jogo e SciTec Jr. ao sistema. Formação prevista e experiência ficam separadas. O currículo continua acessível no topo. |
| 05 · [Bruno Simon](https://bruno-simon.com/) — Conduzir pelo cenário é a própria demonstração de habilidade. Há instruções por dispositivo e opção de qualidade. | Uma interação pode provar a especialidade. Ela também cria custos de processamento e de aprendizagem. | Confinar a experiência de jogo ao próprio COVID SURVIVOR. Pôster estático, controle “Ver gameplay” e vídeo sob demanda. Leitura e contato independem de renderização 3D. |
| 06 · [Rauno Freiberg](https://rauno.me/) — Apresentação curta, caminhos para experimentos e estado de confirmação ao copiar o e-mail. | Uma microinteração útil confirma que uma ação terminou. | E-mail legível com link e botão separado “Copiar e-mail”. Anunciar “E-mail copiado” em português somente após sucesso. Em caso de falha, manter seleção manual. |
| 07 · [Julia Evans](https://jvns.ca/) — Salto para o conteúdo, índice temático e títulos sobre tarefas específicas de programação. | Uma pergunta técnica bem delimitada facilita reencontrar o que interessa. | Usar “Como o servidor verifica o acesso” no detalhe do SciTec OS. O índice serão os próprios projetos, sem taxonomia de blog. |
| 08 · [Chip Huyen](https://huyenchip.com/) — A biografia combina um detalhe pessoal, uma direção em IA e ferramentas públicas com função explícita. | Contexto pessoal e exemplos dão sentido a uma área ampla como IA. | Ligar São José dos Campos, UNIFESP e contato com clientes à ferramenta que pontua leads. Explicar em que etapa entra a IA e preservar a autoria da base anterior. |
| 09 · [Eugene Yan](https://eugeneyan.com/) — Mantém protótipos identificados separadamente de palestras e textos técnicos, inclusive sobre avaliação. | Nomear o tipo de evidência ajuda a interpretar o que foi demonstrado. | Distinguir captura real, gameplay, código e demonstração de hackathon. No Leads, documentar como se avaliou a pontuação só quando houver uma avaliação real. |
| 10 · [Andrej Karpathy](https://karpathy.ai/) — Indica percursos distintos para públicos técnico e geral em seu material de IA. | O nível de detalhe pode mudar sem fragmentar a mensagem. | Uma frase explica o efeito para quem recruta. O modal mostra o mecanismo para quem entrevista. No SciTec OS, passar de “cada diretoria acompanha suas etapas” para a regra comum de autorização. |
| 11 · [Simon Willison](https://simonwillison.net/) — Entradas, notas, ferramentas e links tornam o trabalho consultável ao longo do tempo. | Um registro ganha valor quando cada observação leva à sua fonte. | Numerar por ordem editorial e ligar a nota ao artefato correto, por exemplo ao roteiro de testes. Sem calendário de atividade, hashes simulados ou datas deduzidas de commits. |
| 12 · [Filippo Valsorda](https://filippo.io/) — Delimita o software que mantém e descreve cada ferramenta pela finalidade. | Escopo e verbo precisos dão credibilidade a afirmações sobre segurança. | Dizer “implementei a verificação de permissões no servidor”. Descrever cibersegurança como interesse e deixar de fora títulos de especialista, garantias e selos de segurança. |
| 13 · [Troy Hunt](https://www.troyhunt.com/) — O produto Have I Been Pwned aparece na apresentação e conduz a relatos de trabalho. | Associar o nome a um produto reconhecível cria uma lembrança concreta. | O produto que acompanha o nome de João é o SciTec OS. A entrada seguinte mostra uma integração dentro dele. O visitante pode entender a relação entre os dois sem conhecer a empresa júnior. |

**Leitura do conjunto.** Pedro e Bruno usam uma experiência visual para convidar à exploração. Brittany e Emil encurtam o caminho até uma entrega. Para uma candidatura júnior, vale preservar o segundo caminho já na abertura e concentrar a exploração no detalhe. A transição de uma entrada ampla para duas menores e depois para um índice dá ritmo mesmo com toda animação desligada.

## 2. Como avaliar os primeiros dez segundos

Dez segundos são uma janela de teste definida para este projeto. A [pesquisa de navegação do Nielsen Norman Group](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) trata da permanência em páginas em geral. A [orientação do GitHub para candidaturas](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) fala em poucos minutos para explorar projetos. Nenhuma delas estabelece um cronômetro universal de recrutamento.

A [perspectiva de recrutamento da Olsys](https://careers.olsys.global/building-a-technical-portfolio-that-gets-attention-a-recruiters-perspective/) distingue a primeira leitura de uma revisão técnica. Na primeira, importam aderência à vaga, problema, contribuição, clareza e coerência com o currículo. A [Intuit, sobre estágio em engenharia](https://www.intuit.com/blog/innovative-thinking/how-to-get-software-engineering-internship/), destaca projetos que o candidato saiba discutir e trabalho em colaboração. O GitHub orienta fixar de três a cinco repositórios relevantes com instruções de uso. A escolha de três destaques na página é editorial.

| Pergunta de triagem | Resposta que deve aparecer sem abrir um modal |
| --- | --- |
| Quem é e em que momento está? | João Gabriel Vaz, estudante da UNIFESP e técnico em Desenvolvimento de Sistemas. |
| Em que tipo de trabalho se encaixa? | Engenharia de software com exemplo de sistema interno. IA aplicada aparece na qualificação de leads. |
| Qual foi a contribuição dele? | Construiu o SciTec OS e o jogo por inteiro. Integrou e ampliou o Leads existente. |
| Existe algo que eu possa examinar? | Uma decisão sobre acesso, o caminho para o código e uma gravação de jogo identificada. |
| Como avanço? | Projetos, currículo, GitHub e contato com rótulos claros. |

**Teste proposto.** Mostrar a abertura por dez segundos, sem orientar a pessoa. Ocultar a tela e pedir nome, formação, um projeto e o papel de João. Reabrir e observar se encontra currículo e código sem explicação. Repetir em celular. Se a lembrança for apenas “site vermelho” ou a autoria do Leads ficar ambígua, rever a ordem e os verbos antes de ajustar efeitos. O teste ainda não foi realizado.

### Sinais por área

Os anúncios abaixo ilustram competências pedidas no Brasil. São referências de perfil, inclusive quando as inscrições já encerraram. Não permitem inferir como toda empresa pontua um site.

| Área e fonte | Sinal procurado | Prova de João e limite |
| --- | --- | --- |
| Engenharia · [Instituto Eldorado](https://institutoeldorado.gupy.io/jobs/11343835) e Intuit | Fundamentos de desenvolvimento, Git, validação e capacidade de explicar o trabalho. | SciTec OS mostra uma escolha de arquitetura. O [roteiro manual do jogo](https://github.com/brinelso/COVID_SURVIVOR/blob/main/docs/testes.md) mostra como reproduzir comportamentos. Roteiro não comprova cobertura automatizada ou aprovação dos testes. |
| IA aplicada · [Valgroup](https://valgroup.gupy.io/jobs/12968781) e [Visagio](https://visagio.gupy.io/jobs/12652087) | A primeira menciona portfólio, Python, APIs, preparação de dados, avaliação e documentação. A segunda associa programação e dados a uma seleção com etapa técnica. | Mostrar entrada, tarefa, saída e decisão humana no Leads. Identificar a análise opcional por IA. Faltam exemplo liberado e critério de avaliação para falar em qualidade ou ganhos. |
| Cibersegurança · [UOL EdTech, estágio em gestão de acessos](https://uoledtech.gupy.io/jobs/12869802) e [estudo ISC2](https://www.isc2.org/Insights/2025/06/cybersecurity-hiring-trends-study) | A vaga pede noções de autenticação, autorização e registro de evidências. O estudo destaca raciocínio analítico, resolução de problemas e colaboração em início de carreira. A amostra abrange seis países, sem Brasil. | Explicar o que a interface exibe e o que o servidor autoriza. Ligar ao trabalho na SciTec Jr. Evitar alegar auditoria, atuação em segurança ou redução de incidentes. |

## 3. Texto que funciona em português

| Referência | Princípio | Aplicação com voz própria |
| --- | --- | --- |
| [Guia de Comunicação Cidadã do ES](https://comunicacaocidada.es.gov.br/diretrizes/use-titulos-precisos-e-informativos/) e refs. 02 e 13 | Títulos precisam fazer sentido quando lidos em sequência, inclusive por leitor de tela. | Nome como H1. Logo abaixo, área e trabalho concreto. “Experiência e formação” torna a seção localizável. A identidade Build Log fica na numeração. |
| [Guia de edição do gov.br](https://www.gov.br/pt-br/guia-de-edicao-de-servicos-do-gov.br/escrevendo-o-seu-texto), [Matriz RS](https://matriz.rs.gov.br/linguagem-simples-e-acessibilidade) e refs. 04 e 08 | Ordem direta, frases curtas, detalhe que só aquela pessoa poderia dar. | Bio em primeira pessoa. “Na SciTec Jr., converso com clientes para entender o que precisam. Também desenvolvi o sistema que organiza o trabalho das diretorias.” |
| [Olsys](https://careers.olsys.global/building-a-technical-portfolio-that-gets-attention-a-recruiters-perspective/) e refs. 03, 09 e 12 | Problema, contribuição, tecnologia no contexto e consequência observável. | “O Leads Manager já encontrava comércios por região. Integrei a ferramenta ao SciTec OS e acrescentei IA à qualificação. A equipe pode consultar a pontuação de cada oportunidade na triagem.” Python e pandas entram na ficha da base. |

**Regra de edição.** Trocar substantivos abstratos por ações com sujeito claro. “Integração e evolução com IA” esconde a autoria. “Integrei” e “adicionei” delimitam a contribuição. “Gerei mais vendas” exigiria medição. “A equipe pode ordenar os contatos pela pontuação” descreve uma função. Se a frase couber em qualquer perfil após trocar o nome, cortá-la.

**Controle de evidência.** O [repositório do Leads](https://github.com/brinelso/Projeto-Lead-Manager) descreve o fluxo em Python. O [SciTec OS](https://github.com/brinelso/Sistema-de-controle-interno) documenta o minerador integrado, a análise opcional por IA, o ranking, a triagem e a matriz de permissões. Diferenciar os dois destinos. O [jogo](https://github.com/brinelso/COVID_SURVIVOR) documenta progressão e combinações. O [Voidware](https://github.com/guvmancilha-debug/Site_treinamento_Scitec) é um exercício com compra simulada. Para [Bit-AI](https://github.com/pedrohkf/BIT-AI) e Portal SUS, limitar as atribuições ao contexto de João e ao cadastro local. A consulta ao GitHub confirmou a visibilidade pública dos cinco repositórios cadastrados. Isso não libera imagens internas.

## 4. O que o código atual revela

Análise estática de [estrutura](../app/components/portfolio.tsx), [cards](../app/components/project-card.tsx), [motion](../app/components/motion.tsx), [estilos](../app/globals.css), [metadata](../app/layout.tsx) e [dependências](../package.json). Os riscos abaixo devem ser verificados na execução da Fase 3.

| Achado | Custo para o visitante | Decisão e referência |
| --- | --- | --- |
| O hero tem mínimo de 720 px em telas pequenas e pode ocupar a primeira tela inteira no desktop. O nome entra oculto. “Estudante de Ciência da Computação” diverge do nome de curso da trajetória. | O que João fez fica fora de vista. Há risco de divergência com o currículo e de conteúdo invisível até a hidratação. | Nome visível no HTML, formação precisa e uma prova antes da grade. Refs. 02, 04, 13. |
| Os seis itens são destaques. Cinco apontam direto ao GitHub, Portal SUS é um artigo estático. Não existem modais. O aviso de ilustração está apenas no alt de cinco telas. | Projetos de escopos diferentes parecem equivalentes. Uma prévia pode ser confundida com a interface entregue. | Seleção, índice e detalhe local com ação externa independente. Omitir prévias ilustrativas da versão pública. Refs. 01, 02, 09. |
| A faixa de competências se move em ciclo de 46 s, sem pausa visível. Com movimento reduzido, a lista larga pode ficar cortada pelo contêiner. | Parte do repertório depende da animação para ser encontrada. | Substituir por competências agrupadas por projeto, com quebra de linha. [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) e ref. 12. |
| O card soma inclinação de até 5° e 7°, luz, elevação, zoom, seta e rolagem. O CSS reduz a duração mas ainda aplica algumas transformações. O vídeo depende do ponteiro. | O próprio texto inclina. Quem usa toque ou teclado perde a demonstração. | Inclinar só a mídia, manter a tipografia fixa e oferecer reprodução explícita. [Motion](https://motion.dev/docs/react-accessibility), [W3C sobre movimento](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), refs. 01 e 05. |
| O site já tem foco visível, fontes via next/font, capas WebP e vídeo com pôster. A foto e as telas usam img. A página inteira está sob um componente cliente. | Há margem para reduzir transferência e hidratação. O peso real precisa de medição. | Preservar os acertos, usar [next/image e sizes](https://nextjs.org/docs/15/app/api-reference/components/image), isolar as interações e adiar o [vídeo](https://web.dev/articles/lazy-loading-video). Preferir [transform e opacity](https://web.dev/articles/animations-guide). Ref. 05. |
| O Open Graph é parcial e não há imagem social, sitemap ou Person no clone. | Ao compartilhar, a apresentação não evidencia o projeto principal. | A mesma hierarquia de nome e entrega vira capa social tipográfica. [Metadata no Next 15](https://nextjs.org/docs/15/app/getting-started/metadata-and-og-images) e ref. 13. |

### Contraste e critérios de verificação

Calculei o contraste a partir dos valores sRGB sólidos do CSS, pela [fórmula WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Para texto comum, o piso AA é 4,5 para 1. Para texto grande, 3 para 1. Os valores abaixo são aproximados. Imagem de fundo, opacidade, foco e estados de interação exigem inspeção renderizada.

| Par | Razão | Consequência |
| --- | ---: | --- |
| Rodapé `#77736e` sobre `#0b0b0a` | 4,18 | Corrigir o texto pequeno. |
| Seleção `#f2efe9` sobre `#e63a2e` | 3,65 | Usar tinta escura na seleção. |
| Vermelho `#e63a2e` sobre `#0b0b0a` | 4,70 | Serve nessa base. Sobre o painel `#121211` cai para 4,47, insuficiente para legenda comum. |
| Vermelho claro `#ff5a4e` sobre `#121211` | 6,09 | Bom candidato a link curto e foco sobre o painel. |
| Cinza `#b5b1aa` sobre `#121211` | 8,78 | Usar em legendas e metadados. |

O [padrão de diálogo da WAI](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) fundamenta a gestão de foco proposta para a ref. 01. Para desempenho, separar [métricas de campo](https://web.dev/articles/vitals) da [variação de pontuação em laboratório](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring). A meta 95+ nas quatro categorias é um objetivo do projeto. Não houve execução de Lighthouse, build ou lint nesta fase.
