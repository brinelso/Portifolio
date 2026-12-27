import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { featuredProjects, otherProjects, projects } from "../data/projects";
import { ProjectCard } from "./project-card";
import { CopyEmail } from "./motion";
import { ContactForm } from "./contact-form";
import { Stack } from "./stack";
import { Sculpture } from "./sculpture";

function Header() {
  return (
    <header className="shell masthead">
      <a className="skip" href="#projetos">
        Pular para projetos
      </a>
      <a className="brand" href="#inicio" aria-label="JGV Build Log, início">
        <span className="mark" aria-hidden />
        JGV <span className="brand-log mono">Build Log</span>
      </a>
      <nav aria-label="Navegação principal">
        <a href="#projetos">Projetos</a>
        <a href="#stack">Stack</a>
        <a href="#trajetoria">Trajetória</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
      <span className="place mono">
        <MapPin size={15} aria-hidden />
        São José dos Campos, SP
      </span>
    </header>
  );
}

function Profiles() {
  return (
    <>
      <a className="text-link" href={profile.github}>
        GitHub <ArrowUpRight size={16} aria-hidden />
      </a>
      <a className="text-link" href={profile.linkedin}>
        LinkedIn <ArrowUpRight size={16} aria-hidden />
      </a>
    </>
  );
}

function Resume() {
  return (
    <a className="button secondary" href="/curriculo.pdf" download>
      Currículo <span className="sr-only">em PDF</span>
      <Download size={17} aria-hidden />
    </a>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <p className="eyebrow field">Engenharia de software</p>
        <h1 id="name">
          {profile.name.split(" ").map((word, i) => (
            <span key={word}>
              {i > 0 && " "}
              <b style={{ animationDelay: i * 80 + "ms" }}>{word}</b>
            </span>
          ))}
          <span aria-hidden>.</span>
        </h1>
        <p className="training">
          Estudante da <strong>UNIFESP</strong> <span>·</span> Técnico em Desenvolvimento de Sistemas
        </p>
        <p className="lead">
          Criei o SciTec OS para organizar o trabalho das diretorias da SciTec Jr. Também integrei o Leads
          Manager ao sistema e usei IA para pontuar oportunidades de negócio.
        </p>
        <div className="actions">
          <a href="#projetos" className="button primary">
            Ver projetos <ArrowDown size={18} aria-hidden />
          </a>
          <Resume />
          <div className="profiles">
            <Profiles />
          </div>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="section-title">
      <span aria-hidden className="mark" />
      {children}
    </h2>
  );
}

function Projects() {
  return (
    <section id="projetos" className="section projects">
      <SectionTitle>Projetos selecionados</SectionTitle>
      <div className="project-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
      <h2 className="other-title">Outros projetos</h2>
      <div className="archive-grid">
        {otherProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index + featuredProjects.length} compact />
        ))}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="trajetoria" className="section split">
      <SectionTitle>Experiência e formação</SectionTitle>
      <ol className="history">
        <li>
          <p className="eyebrow">Assessor de Negócios</p>
          <h3>SciTec Jr.</h3>
          <p>
            Converso com clientes, levanto requisitos e desenvolvo soluções em equipe nas áreas de Tecnologia
            e Software e de Dados e Inteligência.
          </p>
        </li>
        <li>
          <p className="eyebrow">Conclusão prevista para 2029</p>
          <h3>{profile.university} (UNIFESP)</h3>
          <p>{profile.degree}, com foco em Ciência da Computação.</p>
        </li>
        <li>
          <p className="eyebrow">2023–2025</p>
          <h3>ETEC Pindamonhangaba</h3>
          <p>Técnico em Desenvolvimento de Sistemas. Meu trabalho de conclusão de curso foi o Bit-AI.</p>
        </li>
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="section split about">
      <div>
        <SectionTitle>Sobre mim</SectionTitle>
        <div className="photo">
          <Image
            className="portrait"
            src="/eu.jpeg"
            alt="João Gabriel Vaz"
            width={1200}
            height={1600}
            unoptimized
          />
        </div>
      </div>
      <div className="bio">
        <p>
          Sou de São José dos Campos. Na SciTec Jr., uma parte do meu trabalho é ouvir o que o cliente
          precisa. A outra é traduzir isso em decisões de software.
        </p>
        <p>
          No SciTec OS, uma dessas decisões foi definir como cada diretoria acessa suas ferramentas. É uma das
          questões que despertam meu interesse por cibersegurança.
        </p>
        <p>
          Gosto de trabalhar no back-end e de aplicar IA a tarefas específicas, como qualificar contatos
          comerciais. Também me interesso por Java e Spring Boot.
        </p>
        <p className="languages mono">Português nativo · Inglês intermediário</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contato" className="shell section">
      <div className="reach">
        <div>
          <SectionTitle>Contato</SectionTitle>
          <p className="contact-invite">
            Vamos conversar<span>?</span>
          </p>
          <p className="lead">
            Quer saber mais sobre um projeto ou falar de uma oportunidade em desenvolvimento? Escreva por
            aqui.
          </p>
          <div className="contact-row">
            <a className="email" href={"mailto:" + profile.email}>
              {profile.email}
              <ArrowUpRight aria-hidden />
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
        <ContactForm direct={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)} />
      </div>
      <div className="bottom">
        <a className="mono phone" href="tel:+5512981097784">
          (12) 98109-7784
        </a>
        <Profiles />
        <Resume />
        <a href="#inicio" className="text-link">
          Voltar ao início <ArrowUp size={16} aria-hidden />
        </a>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <div id="inicio">
      <Header />
      <main className="shell">
        <Hero />
        <Projects />
        <Stack projects={projects.map(({ title, stack }) => ({ title, stack }))}>
          <SectionTitle>Minha stack</SectionTitle>
        </Stack>
        <Journey />
        <About />
      </main>
      <Contact />
    </div>
  );
}
