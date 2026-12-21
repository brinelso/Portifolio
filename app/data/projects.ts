/**
 * Cadastro dos projetos do portfólio.
 *
 * Para adicionar um projeto, copie um objeto da lista `projects` e preencha os campos.
 * Regras:
 * - Deixe `status` vazio até confirmar o estado real. "Em andamento" só para projetos confirmados.
 * - `role` descreve SUA contribuição. Enquanto não estiver confirmada, deixe `undefined`:
 *   o card simplesmente não mostra a linha.
 * - `links` aceita apenas URLs reais. Sem link, o card não vira link.
 * - `cover` define a capa. Use `kind: "image"` (imagem fixa), `kind: "screen"` (captura de página
 *   inteira que rola no hover) ou `kind: "video"` (mp4 curto e mudo que toca no hover), com arquivos
 *   em `public/projects/<slug>/`. Informe width/height reais
 *   da imagem em "screen". As telas atuais de SciTec OS, Leads, Bit-AI, Voidware e Portal SUS são
 *   prévias ilustrativas: troque por capturas reais quando tiver.
 */

export type ProjectStatus = "Em andamento" | "Concluído" | "Pausado";

export type ProjectCover =
  | { kind: "image"; src: string; alt: string; sprite?: { src: string; alt: string }; pixelated?: boolean }
  /** Tela longa que rola dentro de uma "janela" quando o mouse passa (como uma captura de página inteira). */
  | { kind: "screen"; src: string; alt: string; width: number; height: number; backdrop: string }
  /** Vídeo curto de gameplay: mostra o poster parado e toca quando o mouse passa no card. */
  | { kind: "video"; src: string; poster: string; alt: string }
  | { kind: "wordmark"; text: string; accent?: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role?: string;
  stack: string[];
  status?: ProjectStatus;
  period?: string;
  context?: string;
  cover: ProjectCover;
  links?: { repo?: string; demo?: string; video?: string };
  /** true = aparece na grade principal; false = vai para a lista "Outros projetos". */
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "covid-survivor",
    title: "COVID SURVIVOR",
    category: "Jogo · Unity",
    summary:
      "Sobrevivência em arena 2D. Um médico combina elementos para criar magias, atravessa ondas de vírus e enfrenta cinco chefes em busca dos vinte pergaminhos da cura.",
    role: "Desenvolvimento completo do jogo",
    stack: ["Unity", "C#", "Game design"],
    status: undefined, // TODO: confirmar se está concluído ou em andamento
    period: "2026",
    context: "Projeto de faculdade",
    cover: {
      kind: "video",
      src: "/projects/covid-survivor/gameplay.mp4",
      poster: "/projects/covid-survivor/gameplay-poster.webp",
      alt: "Gameplay de COVID SURVIVOR: o médico enfrenta o chefe Colosso Celeste cercado de vírus",
    },
    links: { repo: "https://github.com/brinelso/COVID_SURVIVOR" },
    featured: true,
  },
  {
    slug: "scitec-os",
    title: "SciTec OS",
    category: "Sistema interno",
    summary:
      "Sistema de gestão operacional da SciTec Jr.: funis de processo por diretoria, ferramentas setoriais e permissões verificadas no servidor.",
    role: "Desenvolvimento completo do sistema",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind"],
    status: undefined,
    period: "2026",
    context: "SciTec Jr.",
    cover: { kind: "screen", src: "/projects/scitec-os/tela.webp", alt: "Prévia ilustrativa da interface do SciTec OS", width: 1280, height: 1206, backdrop: "radial-gradient(120% 90% at 20% 0%, #4c2a9e 0%, #1b1430 55%, #0f0d16 100%)" },
    links: { repo: "https://github.com/brinelso/Sistema-de-controle-interno" },
    featured: true,
  },
  {
    slug: "b2b-leads-manager",
    title: "B2B Leads Manager",
    category: "Dados · Automação",
    summary:
      "Pipeline em Python que minera comércios de um bairro, audita a saúde técnica dos sites e classifica cada estabelecimento em uma oferta comercial. Uma etapa com IA pontua o potencial de cada lead.",
    role: "Integração ao SciTec OS e evolução com IA para qualificar e pontuar os leads",
    stack: ["Python", "pandas", "Overpass API", "Nominatim", "IA"],
    status: undefined,
    period: "2026",
    context: "Integrado ao SciTec OS",
    cover: { kind: "screen", src: "/projects/b2b-leads-manager/tela.webp", alt: "Prévia ilustrativa da interface do B2B Leads Manager", width: 1280, height: 1189, backdrop: "radial-gradient(120% 90% at 80% 0%, #7a1f1a 0%, #2a1412 55%, #121110 100%)" },
    links: { repo: "https://github.com/brinelso/Projeto-Lead-Manager" },
    featured: true,
  },
  {
    slug: "bit-ai",
    title: "Bit-AI",
    category: "SaaS · TCC",
    summary:
      "Aplicação full stack de geração de conteúdo com IA, com autenticação de usuários, modelagem relacional e integração com APIs REST.",
    role: "Front-end, autenticação, modelagem relacional e integração com APIs REST",
    stack: ["React", "Node.js", "MySQL", "Firebase"],
    context: "TCC · ETEC Pindamonhangaba",
    cover: { kind: "screen", src: "/projects/bit-ai/tela.webp", alt: "Prévia ilustrativa da interface do Bit-AI", width: 1280, height: 1771, backdrop: "radial-gradient(120% 90% at 30% 0%, #8a3fd1 0%, #2a1150 55%, #0d0818 100%)" },
    links: { repo: "https://github.com/pedrohkf/BIT-AI" },
    featured: true,
  },
  {
    slug: "portal-sus",
    title: "Portal SUS",
    category: "Hackathon",
    summary: "Aplicação React para acesso a serviços do SUS, com navegação por seleção de portais.",
    role: "Prototipação, correção de importações e adaptação para demonstração independente do back-end",
    stack: ["React"],
    cover: { kind: "screen", src: "/projects/portal-sus/tela.webp", alt: "Prévia ilustrativa da interface do Portal SUS", width: 1280, height: 1285, backdrop: "radial-gradient(120% 90% at 70% 0%, #1d5fa8 0%, #102a4a 55%, #0b1320 100%)" },
    featured: true,
  },
  {
    slug: "voidware",
    title: "Voidware",
    category: "E-commerce · Trainee SciTec Jr.",
    summary: "Loja de periféricos em equipe, com catálogo de 9 produtos em 3 categorias, API REST e carrinho em sessionStorage.",
    stack: ["HTML5", "JavaScript", "Express.js", "API REST"],
    cover: { kind: "screen", src: "/projects/voidware/tela.webp", alt: "Prévia ilustrativa da interface do Voidware", width: 1280, height: 1878, backdrop: "radial-gradient(120% 90% at 50% 0%, #1d4ed8 0%, #12203a 55%, #0b111c 100%)" },
    links: { repo: "https://github.com/guvmancilha-debug/Site_treinamento_Scitec" },
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
