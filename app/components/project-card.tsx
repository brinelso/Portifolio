import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { Project } from "../data/projects";
import { Details, Frame } from "./motion";

function Sources({ project }: { project: Project }) {
  return project.sources.map(({ href, label }) => (
    <a key={href} className="text-link" href={href} target="_blank" rel="noreferrer">
      {label}
      <span className="sr-only"> de {project.title} (nova aba)</span>
      <ArrowUpRight size={16} aria-hidden />
    </a>
  ));
}

function Cover({ project }: { project: Project }) {
  const { cover } = project;
  if (cover.kind === "type") {
    return (
      <Frame cover={cover}>
        <div className={"plate plate-" + cover.motif}>
          {cover.motif === "access" && (
            <svg viewBox="0 0 300 210" fill="none" aria-hidden>
              {[64, 32, 0].map((y) => (
                <g key={y} transform={`translate(0 ${y})`} stroke="#191917" strokeWidth="1.5">
                  <path fill={y === 32 ? "#f34031" : "#f2efe9"} d="m150 6 118 58-118 58L32 64Z" />
                  <path fill={y === 32 ? "#b22115" : "#191917"} d="m32 64 118 58 118-58v10l-118 58L32 74Z" />
                  <path d="M150 122v10" stroke="#f2efe9" />
                </g>
              ))}
              <path
                fill="#191917"
                d="m150 29 72 35-72 35-72-35Zm0 14-43 21 43 21 43-21Z"
                fillRule="evenodd"
              />
              <path fill="#f34031" d="m150 53 23 11-23 11-23-11Z" />
            </svg>
          )}
          {cover.motif === "leads" && (
            <svg viewBox="0 0 300 210" fill="currentColor" aria-hidden>
              {Array.from({ length: 9 }, (_, row) =>
                Array.from({ length: 11 - row }, (_, col) => (
                  <circle
                    key={row + "-" + col}
                    cx={40 + row * 11 + col * 22}
                    cy={21 + row * 21}
                    r={3 + row * 0.85}
                  />
                )),
              )}
            </svg>
          )}
          {cover.motif === "title" && (
            <span className="monogram" aria-hidden>
              {project.title}
            </span>
          )}
          <p>{project.note}</p>
        </div>
      </Frame>
    );
  }
  return (
    <Frame cover={cover}>
      <Image
        src={cover.kind === "capture" ? cover.src : cover.poster}
        width={cover.kind === "capture" ? cover.width : 1280}
        height={cover.kind === "capture" ? cover.height : 800}
        alt={cover.alt}
        sizes="(min-width: 1408px) 620px, (min-width: 768px) 46vw, 100vw"
      />
      {cover.kind === "gameplay" && (
        <span className="play mono" aria-hidden>
          <Play size={14} fill="currentColor" /> Ver gameplay
        </span>
      )}
    </Frame>
  );
}

export function ProjectCard({
  project,
  index,
  compact = false,
}: {
  project: Project;
  index: number;
  compact?: boolean;
}) {
  const { cover, category, title, period, status, context, stack } = project;
  const number = String(index + 1).padStart(2, "0");
  return (
    <article
      className={compact ? "entry feature archive" : index === 0 ? "entry feature wide" : "entry feature"}
    >
      <div className="entry-body">
        <div>
          <p className="eyebrow">
            <span className="number">{number}</span>
            {[category, period, status].filter(Boolean).join(" · ")}
          </p>
          <h3>{title}</h3>
        </div>
        <div className="description">
          <p>{project.summary}</p>
          <p className="stack mono">{stack.slice(0, 3).join(" · ")}</p>
        </div>
        <div className="entry-actions">
          <Details title={title} video={cover.kind === "gameplay"}>
            <p className="eyebrow">{[context, period].filter(Boolean).join(" · ")}</p>
            {project.role && <p className="role">{project.role}</p>}
            {cover.kind === "gameplay" && (
              <figure>
                <video
                  width={1280}
                  height={800}
                  controls
                  playsInline
                  preload="none"
                  poster={cover.poster}
                  src={cover.src}
                  aria-label="Gameplay de COVID SURVIVOR sem áudio"
                />
                <figcaption>{cover.alt}</figcaption>
              </figure>
            )}
            {cover.kind === "capture" && (
              <Image
                src={cover.src}
                width={cover.width}
                height={cover.height}
                sizes="(min-width: 820px) 740px, 94vw"
                alt={cover.alt}
              />
            )}
            {cover.kind === "type" && cover.illustration && (
              <details className="illustration">
                <summary>Ver prévia ilustrativa</summary>
                <figure>
                  <figcaption>Prévia ilustrativa de {title}. A interface real pode ser diferente.</figcaption>
                  <Image {...cover.illustration} alt={"Ilustração da interface de " + title} unoptimized />
                </figure>
              </details>
            )}
            <h3>{project.decision}</h3>
            <p>{project.detail}</p>
            <p className="stack mono">{stack.join(" · ")}</p>
            {project.sources.length > 0 && (
              <div className="modal-links">
                <Sources project={project} />
              </div>
            )}
          </Details>
          <Sources project={project} />
        </div>
      </div>
      <Cover project={project} />
    </article>
  );
}
