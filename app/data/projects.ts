// A ordem define o índice editorial. Omitir período, status e links sem confirmação.
// TODO: substituir as cinco composições tipográficas por capturas reais autorizadas.
// As telas provisórias recebem um aviso na prévia e na ficha.
type Illustration = { src: string; width: number; height: number };
export type ProjectCover =
  | { kind: "type"; motif: "access" | "leads" | "title"; illustration?: Illustration }
  | { kind: "capture"; src: string; alt: string; width: number; height: number }
  | { kind: "gameplay"; src: string; poster: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role?: string;
  note: string;
  decision: string;
  detail: string;
  stack: string[];
  status?: "Em andamento" | "Concluído" | "Pausado";
  period?: string;
  context: string;
  cover: ProjectCover;
  sources: { label: string; href: string }[];
  featured: boolean;
};

const scitec = "https://github.com/brinelso/Sistema-de-controle-interno";
const game = "https://github.com/brinelso/COVID_SURVIVOR";

export const projects: Project[] = [
  {
    slug: "scitec-os",
    title: "SciTec OS",
    category: "Sistema interno",
    context: "SciTec Jr.",
    period: "2026",
    summary:
      "Desenvolvi todo o sistema interno da SciTec Jr. Cada diretoria acompanha seus processos por etapas, com permissões verificadas no servidor.",
    role: "Desenvolvimento completo do sistema",
    note: "A tela e o servidor consultam a mesma regra de acesso.",
    decision: "Como o servidor verifica o acesso",
    detail:
      "Cada diretoria tem processos e ferramentas próprios. Organizei o trabalho em quadros com etapas configuráveis e centralizei as regras de acesso. A interface consulta essas regras para exibir as ações disponíveis. Quando alguém faz uma solicitação, o servidor também verifica a permissão.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind"],
    cover: {
      kind: "type",
      motif: "access",
      illustration: { src: "/projects/scitec-os/tela.webp", width: 1280, height: 1206 },
    },
    sources: [{ label: "Código", href: scitec }],
    featured: true,
  },
  {
    slug: "b2b-leads-manager",
    title: "B2B Leads Manager",
    category: "IA aplicada",
    context: "Integração ao SciTec OS",
    period: "2026",
    summary:
      "Integrei o Leads Manager ao SciTec OS e acrescentei uma etapa de IA para qualificar e pontuar possíveis clientes.",
    role: "Integração e qualificação de contatos com IA",
    note: "A busca por comércios já existia. A pontuação ajuda a decidir com quem falar primeiro.",
    decision: "Da busca à triagem",
    detail:
      "A ferramenta original, feita em Python, encontra comércios por região e analisa seus sites. Integrei esse fluxo ao sistema e adicionei a opção de usar IA na qualificação dos contatos. No SciTec OS, a equipe pode consultar a lista por pontuação, abrir a ficha de uma empresa e encaminhá-la para triagem.",
    stack: ["Python", "pandas", "Overpass API", "Nominatim"],
    cover: {
      kind: "type",
      motif: "leads",
      illustration: { src: "/projects/b2b-leads-manager/tela.webp", width: 1280, height: 1189 },
    },
    sources: [
      { label: "Versão em Python", href: "https://github.com/brinelso/Projeto-Lead-Manager" },
      { label: "Integração", href: scitec + "/tree/main/app/tools/lead-miner" },
    ],
    featured: true,
  },
  {
    slug: "covid-survivor",
    title: "COVID SURVIVOR",
    category: "Jogo 2D",
    context: "Projeto de faculdade",
    period: "2026",
    summary:
      "Criei o jogo inteiro em Unity. Você controla um médico, combina elementos e enfrenta cinco chefes em busca dos vinte pergaminhos da cura.",
    role: "Desenvolvimento completo do jogo",
    note: "Quando você sobe de nível, a arena para. É hora de escolher um elemento.",
    decision: "O que muda a cada escolha",
    detail:
      "A vacina dispara sozinha contra o vírus mais próximo. Ao subir de nível, você escolhe um elemento que substitui o disparo inicial. Depois, dá para combinar até três elementos. Um dos testes propõe alinhar dois inimigos para conferir se a rajada de Água e Fogo atinge o segundo.",
    stack: ["Unity", "C#", "Game design"],
    cover: {
      kind: "gameplay",
      src: "/projects/covid-survivor/gameplay.mp4",
      poster: "/projects/covid-survivor/gameplay-poster.webp",
      alt: "O médico desvia de vírus na arena durante a batalha contra o Colosso Celeste.",
    },
    sources: [
      { label: "Código", href: game },
      { label: "Roteiro de testes", href: game + "/blob/main/docs/testes.md" },
    ],
    featured: true,
  },
  {
    slug: "bit-ai",
    title: "Bit-AI",
    category: "TCC",
    context: "ETEC Pindamonhangaba",
    summary:
      "No meu TCC, trabalhei na interface, na autenticação e no banco de dados de uma aplicação que gera conteúdo com IA.",
    role: "Front-end, autenticação, modelagem relacional e integração com APIs REST",
    note: "Como ligar a interface às APIs de geração de conteúdo?",
    decision: "Da conta ao conteúdo",
    detail:
      "Modelei as relações entre os dados e integrei a interface às APIs REST. Também trabalhei na autenticação de quem usa a aplicação.",
    stack: ["React", "Node.js", "MySQL", "Firebase"],
    cover: {
      kind: "type",
      motif: "title",
      illustration: { src: "/projects/bit-ai/tela.webp", width: 1280, height: 1771 },
    },
    sources: [{ label: "Código", href: "https://github.com/pedrohkf/BIT-AI" }],
    featured: false,
  },
  {
    slug: "portal-sus",
    title: "Portal SUS",
    category: "Protótipo",
    context: "Hackathon",
    summary: "Adaptei o protótipo de um hackathon para demonstrar a navegação sem depender do back-end.",
    role: "Prototipação e adaptação para demonstração local",
    note: "Como mostrar a navegação do Portal SUS sem o back-end?",
    decision: "Uma demonstração independente",
    detail:
      "Trabalhei na prototipação, corrigi importações e preparei o fluxo de seleção de portais. A demonstração permite percorrer as opções de acesso aos serviços.",
    stack: ["React"],
    cover: {
      kind: "type",
      motif: "title",
      illustration: { src: "/projects/portal-sus/tela.webp", width: 1280, height: 1285 },
    },
    sources: [], // TODO: incluir o link público se disponível.
    featured: false,
  },
  {
    slug: "voidware",
    title: "Voidware",
    category: "E-commerce",
    context: "Trainee da SciTec Jr.",
    summary:
      "No programa trainee da SciTec Jr., participei de um projeto em equipe para simular uma loja de periféricos.",
    // TODO: confirmar a contribuição individual antes de atribuir funcionalidades.
    note: "O que acontece com os itens ao sair da página do produto?",
    decision: "Como o carrinho mantém os itens",
    detail:
      "A loja reúne nove produtos em três categorias. O carrinho usa sessionStorage para manter os itens durante a navegação na mesma aba. A compra é simulada.",
    stack: ["HTML5", "JavaScript", "Express.js", "API REST"],
    cover: {
      kind: "type",
      motif: "title",
      illustration: { src: "/projects/voidware/tela.webp", width: 1280, height: 1878 },
    },
    sources: [
      { label: "Código da equipe", href: "https://github.com/guvmancilha-debug/Site_treinamento_Scitec" },
    ],
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);
