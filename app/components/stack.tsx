"use client";

import Image from "next/image";
import { ArrowRight, Braces, KeyRound, MapPinned, Radar } from "lucide-react";
import { useState, type ReactNode } from "react";

const tools = [
  ["TypeScript", "typescript"],
  ["Next.js", "nextjs"],
  ["React", "react"],
  ["JavaScript", "javascript"],
  ["HTML5", "html5"],
  ["CSS3", "css3"],
  ["Tailwind", "tailwindcss"],
  ["Node.js", "nodejs"],
  ["Express.js", "express"],
  ["API REST", Braces],
  ["Auth.js", KeyRound],
  ["Prisma", "prisma"],
  ["PostgreSQL", "postgresql"],
  ["MySQL", "mysql"],
  ["Python", "python"],
  ["pandas", "pandas"],
  ["Overpass API", Radar],
  ["Nominatim", MapPinned],
  ["MongoDB", "mongodb"],
  ["Firebase", "firebase"],
  ["Git", "git"],
  ["Linux", "linux"],
  ["Unity", "unity"],
  ["C#", "csharp"],
  ["C", "c"],
  ["C++", "cplusplus"],
  ["Java", "java"],
  ["Spring Boot", "spring"],
] as const;

type StackProps = { children: ReactNode; projects: { title: string; stack: string[] }[] };

export function Stack({ children, projects }: StackProps) {
  const [selected, setSelected] = useState(0);
  const filters = [{ title: "Todas as ferramentas", stack: tools.map(([name]) => name) }, ...projects];
  const filter = filters[selected];
  return (
    <section id="stack" className="section toolbox">
      <div>
        {children}
        <p className="filter-hint mono">Destacar por projeto</p>
        <div className="filters" role="group" aria-label="Destacar ferramentas por projeto">
          {filters.map(({ title }, i) => (
            <button type="button" key={title} aria-pressed={selected === i} onClick={() => setSelected(i)}>
              {title}
              <ArrowRight size={17} aria-hidden />
            </button>
          ))}
        </div>
      </div>
      <div>
        <p role="status" className="sr-only">
          {filter.title} — {filter.stack.join(", ")}
        </p>
        <ul className="tool-grid" aria-label="Linguagens e ferramentas">
          {tools.map(([name, Icon], i) => {
            const lit = filter.stack.includes(name);
            const interest = name === "Java" || name === "Spring Boot";
            return (
              <li key={name} data-lit={lit} style={{ transitionDelay: (i % 7) * 26 + "ms" }}>
                {typeof Icon === "string" ? (
                  <Image
                    className={"tool-icon icon-" + Icon}
                    src={"/stack/" + Icon + ".svg"}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                  />
                ) : (
                  <Icon className="tool-icon" size={36} strokeWidth={1.6} aria-hidden />
                )}
                <span>
                  {name}
                  {interest && <sup aria-hidden>*</sup>}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="tool-note mono">
          <span>*</span> Tenho interesse em aprofundar meus estudos de Java e Spring Boot.
        </p>
      </div>
    </section>
  );
}
