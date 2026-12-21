/**
 * Cadastro dos projetos do portfólio.
 *
 * Para adicionar um projeto, copie um objeto da lista `projects` e preencha os campos.
 * Regras:
 * - Deixe `status` vazio até confirmar o estado real. "Em andamento" só para projetos confirmados.
 * - `role` descreve SUA contribuição. Enquanto não estiver confirmada, deixe `undefined`:
 *   o card simplesmente não mostra a linha.
 * - `links` aceita apenas URLs reais. Sem link, o card não vira link.
 * - `cover` define a capa. Use `kind: "image"` com arquivos em `public/projects/<slug>/`,
 *   ou um dos visuais desenhados em código ("system", "data", "wordmark").
 */

export type ProjectStatus = "Em andamento" | "Concluído" | "Pausado";

export type ProjectCover =
  | { kind: "image"; src: string; alt: string; sprite?: { src: string; alt: string }; pixelated?: boolean }
  | { kind: "system" }
  | { kind: "data" }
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
    role: undefined, // TODO: confirmar contribuição (código, design, arte?) e se foi em grupo
    stack: ["Unity", "C#", "Game design"],
    status: undefined, // TODO: confirmar se está concluído ou em andamento
    period: "2026",
    context: "Projeto de faculdade",
    cover: {
      kind: "image",
      src: "/projects/covid-survivor/bioma-lava.png",
      alt: "",
      sprite: { src: "/projects/covid-survivor/medico.png", alt: "Médico em pixel art, personagem jogável de COVID SURVIVOR" },
      pixelated: true,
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
    role: undefined, // TODO: confirmar quais partes desenvolveu e se pode divulgar telas
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind"],
    status: undefined,
    period: "2026",
    context: "SciTec Jr.",
    cover: { kind: "system" },
    links: { repo: "https://github.com/brinelso/Sistema-de-controle-interno" },
    featured: true,
  },
  {
    slug: "b2b-leads-manager",
    title: "B2B Leads Manager",
    category: "Dados · Automação",
    summary:
      "Pipeline em Python que minera comércios de um bairro, audita a saúde técnica dos sites e classifica cada estabelecimento em uma oferta comercial, exportando tudo em CSV.",
    role: undefined, // TODO: confirmar papel e se há demonstração
    stack: ["Python", "pandas", "Overpass API", "Nominatim"],
    status: undefined,
    period: "2026",
    context: "Projeto pessoal",
    cover: { kind: "data" },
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
    cover: { kind: "wordmark", text: "bit", accent: "ai" },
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
    cover: { kind: "wordmark", text: "sus" },
    featured: false,
  },
  {
    slug: "voidware",
    title: "Voidware",
    category: "E-commerce · Trainee SciTec Jr.",
    summary: "Loja de periféricos em equipe, com catálogo de 9 produtos em 3 categorias, API REST e carrinho em sessionStorage.",
    stack: ["HTML5", "JavaScript", "Express.js", "API REST"],
    cover: { kind: "wordmark", text: "void" },
    links: { repo: "https://github.com/guvmancilha-debug/Site_treinamento_Scitec" },
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
