"use client";

import { ArrowDown, ArrowUpRight, Github, Linkedin, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { featuredProjects, otherProjects } from "../data/projects";
import { Reveal, WordReveal } from "./motion";
import { ProjectCard } from "./project-card";

const links = {
  github: "https://github.com/brinelso",
  linkedin: "https://linkedin.com/in/joão-gabriel-vaz",
  email: "mailto:jgvaz4059@gmail.com",
};

const skills = ["Java", "Spring Boot", "Python", "pandas", "TypeScript", "React", "Next.js", "Node.js", "Express.js", "MySQL", "MongoDB", "Firebase", "C/C++", "Linux", "Git"];

const timeline = [
  { when: "Atual", title: "SciTec Jr. · Assessor de Negócios", detail: "Departamentos de Tecnologia e Software e de Dados e Inteligência. Contato com clientes, levantamento de necessidades e desenvolvimento de soluções em equipe." },
  { when: "Até 2029", title: "UNIFESP · Bacharelado Interdisciplinar em Ciências e suas Tecnologias", detail: "Foco em Ciência da Computação. Conclusão prevista em 2029." },
  { when: "2023 — 2025", title: "ETEC Pindamonhangaba · Técnico em Desenvolvimento de Sistemas", detail: "Formação técnica em desenvolvimento de sistemas. TCC: Bit-AI." },
];

const pad = "px-5 sm:px-10 lg:px-16";
const wrap = "mx-auto w-full max-w-[1320px]";

function SectionLabel({ index, children }: { index: string; children: string }) {
  return <div className="mono mb-4 text-xs uppercase tracking-[.08em] text-[#e63a2e]">{"// "}{index} · {children}</div>;
}

function Header() {
  return (
    <header className={`absolute left-0 top-0 z-20 w-full py-7 ${pad}`}>
      <div className={`${wrap} mono flex items-center justify-between gap-6 text-xs uppercase tracking-[.08em] text-[#b5b1aa]`}>
        <a className="focus-ring font-sans text-base font-bold tracking-[.1em] text-[#f2efe9]" href="#inicio" aria-label="João Gabriel Vaz, início">JGV<span className="text-[#e63a2e]">_</span></a>
        <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
          <a className="red-link focus-ring" href="#projetos">Projetos</a>
          <a className="red-link focus-ring" href="#trajetoria">Trajetória</a>
          <a className="red-link focus-ring hidden sm:inline" href="#sobre">Sobre</a>
          <a className="red-link focus-ring" href="#contato">Contato</a>
        </nav>
        <span className="hidden md:block">São José dos Campos · BR</span>
      </div>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className={`relative flex min-h-[720px] flex-col justify-end overflow-hidden pb-14 pt-32 lg:min-h-[min(100svh,1000px)] ${pad}`}>
      <Header />
      <div className={`${wrap} relative`}>
        <div className="mono mb-6 flex items-center gap-3 text-xs text-[#b5b1aa]">
          <motion.span className="h-2 w-2 rounded-full bg-[#e63a2e]" animate={reduce ? undefined : { opacity: [1, 0.35, 1] }} transition={{ duration: 2.4, repeat: Infinity }} />
          ~/joao-gabriel-vaz $ git log --portfolio
        </div>
        <h1 className="display text-[clamp(3.4rem,11.5vw,10.5rem)] leading-[.86]">
          <WordReveal words={["João", "Gabriel"]} className="block" />
          <span className="block"><WordReveal words={["Vaz"]} className="text-[#e63a2e]" /><span className="mono align-baseline text-[.42em] font-normal tracking-normal text-[#6e6a64]">.dev</span></span>
        </h1>
        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-[#d9d5ce] sm:text-xl lg:col-span-6">Desenvolvedor Full Stack com foco em back-end e dados. Estudante de Ciência da Computação na UNIFESP.</p>
          <div className="mono flex flex-wrap gap-3 text-[13px] lg:col-span-5 lg:col-start-8 lg:justify-end">
            <a className="focus-ring inline-flex items-center gap-2 border border-[#3a3835] px-4 py-3.5 transition-colors hover:border-[#e63a2e] hover:text-[#ff5a4e]" href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
            <a className="focus-ring inline-flex items-center gap-2 border border-[#3a3835] px-4 py-3.5 transition-colors hover:border-[#e63a2e] hover:text-[#ff5a4e]" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
            <a className="focus-ring inline-flex items-center gap-2 bg-[#e63a2e] px-4 py-3.5 font-medium text-[#0b0b0a] transition-colors hover:bg-[#ff5a4e]" href="/curriculo.pdf" download>Currículo <ArrowDown size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projetos" className={`py-20 sm:py-28 ${pad}`}>
      <div className={wrap}>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#2a2826] pt-6 sm:mb-14">
          <div><SectionLabel index="01">Projetos</SectionLabel><h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Projetos selecionados</h2></div>
          <p className="mono text-xs uppercase tracking-[.08em] text-[#b5b1aa]">{String(featuredProjects.length).padStart(2, "0")} entradas</p>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>

        {otherProjects.length > 0 && (
          <Reveal className="mt-20">
            <h3 className="mono mb-2 text-xs uppercase tracking-[.08em] text-[#b5b1aa]">Outros projetos</h3>
            <ul className="border-t border-[#2a2826]">
              {otherProjects.map((p) => {
                const href = p.links?.demo ?? p.links?.repo;
                const row = (
                  <div className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] sm:items-baseline sm:gap-8">
                    <span className="text-xl font-medium tracking-[-.03em]">{p.title}</span>
                    <span className="text-sm leading-relaxed text-[#b5b1aa]">{p.summary}</span>
                    <span className="mono text-[11px] uppercase tracking-[.06em] text-[#8e8a84]">{p.category}</span>
                  </div>
                );
                return (
                  <li key={p.slug} className="border-b border-[#22211f]">
                    {href ? <a className="red-link focus-ring block" href={href} target="_blank" rel="noreferrer">{row}</a> : row}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="trajetoria" className={`py-20 sm:py-28 ${pad}`}>
      <div className={`${wrap} grid gap-10 border-t border-[#2a2826] pt-6 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-4"><SectionLabel index="02">Trajetória</SectionLabel><h2 className="text-4xl font-medium tracking-[-.04em] sm:text-5xl">Commit a commit</h2></Reveal>
        <Reveal delay={0.08} className="lg:col-span-8">
          <ol>
            {timeline.map((t) => (
              <li key={t.title} className="grid gap-2 border-b border-[#22211f] py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
                <span className="mono text-sm text-[#8e8a84]">{t.when}</span>
                <div><p className="text-lg font-medium tracking-[-.02em] sm:text-xl">{t.title}</p><p className="mt-2 text-sm leading-relaxed text-[#b5b1aa]">{t.detail}</p></div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className={`py-20 sm:py-28 ${pad}`}>
      <div className={`${wrap} grid gap-12 border-t border-[#2a2826] pt-6 lg:grid-cols-12 lg:gap-10`}>
        <Reveal className="lg:col-span-4">
          <SectionLabel index="03">Sobre</SectionLabel>
          <div className="group relative mt-6 max-w-[360px]">
            <div className="aspect-[4/5] overflow-hidden bg-[#171716]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/eu.jpeg" alt="João Gabriel Vaz" className="h-full w-full object-cover object-[center_42%] grayscale contrast-110 transition-[filter,transform] duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0" />
            </div>
            <span aria-hidden className="absolute -right-2 -top-2 h-14 w-14 border-r-2 border-t-2 border-[#e63a2e]" />
            <span aria-hidden className="absolute -bottom-2 -left-2 h-14 w-14 border-b-2 border-l-2 border-[#e63a2e]" />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <p className="text-[clamp(1.5rem,2.8vw,2.6rem)] font-medium leading-[1.25] tracking-[-.035em] text-[#e8e5df]">
            Estudante na <span className="text-[#e63a2e]">Universidade Federal de São Paulo</span> e técnico em Desenvolvimento de Sistemas. Tenho experiência em projetos Full Stack e me interesso principalmente por back-end com Java e Spring Boot, pelo ecossistema JavaScript e por dados.
          </p>
          <div className="mono mt-12 grid gap-4 border-t border-[#22211f] pt-6 text-sm sm:grid-cols-2">
            <p>Português <span className="text-[#8e8a84]">· nativo</span></p>
            <p>Inglês <span className="text-[#8e8a84]">· intermediário</span></p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden border-y border-[#22211f] py-8" aria-label="Competências técnicas">
      <p className={`mono mb-5 text-xs uppercase tracking-[.08em] text-[#8e8a84] ${pad}`}>Ferramentas que uso</p>
      <div className="flex overflow-hidden">
        <motion.ul className="flex min-w-max items-center" animate={reduce ? undefined : { x: ["0%", "-50%"] }} transition={{ duration: 46, repeat: Infinity, ease: "linear" }}>
          {[...skills, ...skills].map((s, i) => (
            <li key={`${s}-${i}`} aria-hidden={i >= skills.length} className="flex items-center gap-8 px-5 text-xl font-medium tracking-[-.03em] text-[#dedbd5] sm:px-8 sm:text-2xl">{s}<i className="h-1.5 w-1.5 rounded-full bg-[#e63a2e]" /></li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contato" className={`overflow-hidden pb-8 pt-24 sm:pt-32 ${pad}`}>
      <div className={wrap}>
        <Reveal><SectionLabel index="04">Contato</SectionLabel></Reveal>
        <Reveal delay={0.08}>
          <a className="focus-ring group block" href={links.email}>
            <span className="display block text-[clamp(2.8rem,10vw,9.5rem)] leading-[.88] transition-colors duration-500 group-hover:text-[#e63a2e]">Vamos<br />conversar<span className="text-[#e63a2e] transition-colors duration-500 group-hover:text-[#f2efe9]">?</span></span>
            <span className="mono mt-7 inline-flex items-center gap-2 text-sm text-[#b5b1aa] transition-colors group-hover:text-[#f2efe9]">jgvaz4059@gmail.com <MoveUpRight size={15} /></span>
          </a>
        </Reveal>
        <div className="mono mt-24 grid gap-8 border-t border-[#2a2826] py-7 text-xs sm:grid-cols-3 sm:items-end">
          <div><div className="mb-2 uppercase tracking-[.08em] text-[#8e8a84]">Telefone</div><a className="red-link focus-ring" href="tel:+5512981097784">(12) 98109-7784</a></div>
          <div className="flex gap-6 uppercase tracking-[.08em] sm:justify-center">
            <a className="red-link focus-ring inline-flex items-center gap-2" href={links.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
            <a className="red-link focus-ring inline-flex items-center gap-2" href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a>
          </div>
          <div className="uppercase tracking-[.08em] text-[#77736e] sm:text-right">© {new Date().getFullYear()} João Gabriel Vaz</div>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return <main><Hero /><Projects /><Timeline /><About /><Skills /><Contact /></main>;
}
