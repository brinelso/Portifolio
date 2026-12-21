"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Project, ProjectCover } from "../data/projects";

const spring = { stiffness: 160, damping: 18, mass: 0.6 };

/** Hover real (mouse/trackpad). Em telas touch o card fica estático. */
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const tilt = fine && !reduce;

  // Posição do cursor normalizada (0..1) dentro do card.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,90,78,.22), transparent 58%)`;

  function onMove(e: PointerEvent<HTMLElement>) {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  const href = project.links?.demo ?? project.links?.repo;
  const num = String(index + 1).padStart(2, "0");
  const meta = [project.period, project.context].filter(Boolean).join(" · ");

  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#151514]">
        <Cover cover={project.cover} playable={tilt} />
        {tilt && <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: glare }} />}
        <span className="mono absolute left-4 top-4 bg-[#0b0b0a]/85 px-2.5 py-1.5 text-[11px] uppercase tracking-[.08em]">{num} · {project.category}</span>
        {project.status && <span className="mono absolute right-4 top-4 bg-[#f2efe9] px-2.5 py-1.5 text-[11px] uppercase tracking-[.06em] text-[#0b0b0a]">{project.status}</span>}
      </div>
      <div className="flex flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[26px] font-medium leading-tight tracking-[-.04em] sm:text-[32px]">{project.title}</h3>
            {meta && <p className="mono mt-1.5 text-xs text-[#b5b1aa]">{meta}</p>}
          </div>
          {href && (
            <span className="card-arrow mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#3a3835]">
              <ArrowUpRight size={16} />
            </span>
          )}
        </div>
        <p className="text-[15px] leading-relaxed text-[#c9c5be]">{project.summary}</p>
        {project.role && <p className="mono text-xs text-[#8e8a84]">papel › <span className="text-[#f2efe9]">{project.role}</span></p>}
        <p className="mono text-[11px] tracking-[.04em] text-[#b5b1aa]">{project.stack.join(" · ")}</p>
      </div>
    </>
  );

  const className = "project-card group relative block border border-[#262421] bg-[#121211] text-[#f2efe9]";
  const style = tilt ? { rotateX, rotateY, transformPerspective: 1100 } : undefined;

  return href ? (
    <motion.a href={href} target="_blank" rel="noreferrer" aria-label={`${project.title}: abrir ${project.links?.demo ? "demonstração" : "repositório"}`} className={`${className} focus-ring`} style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
      {body}
    </motion.a>
  ) : (
    <motion.article className={className} style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
      {body}
    </motion.article>
  );
}

function Cover({ cover, playable }: { cover: ProjectCover; playable: boolean }) {
  switch (cover.kind) {
    case "video":
      return <VideoCover cover={cover} playable={playable} />;
    case "image":
      return (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover.src} alt={cover.alt} loading="lazy" className={`cover-zoom absolute inset-0 h-full w-full object-cover brightness-75 saturate-[.85] ${cover.pixelated ? "pixelated" : ""}`} />
          {cover.sprite && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover.sprite.src} alt={cover.sprite.alt} loading="lazy" className={`cover-float absolute bottom-[4%] left-1/2 h-[78%] -translate-x-1/2 drop-shadow-[0_18px_24px_rgba(0,0,0,.6)] ${cover.pixelated ? "pixelated" : ""}`} />
          )}
        </>
      );
    case "screen": {
      // Quanto mais longa a tela, mais lenta a rolagem no hover (entre 2,5 s e 7 s).
      const seconds = Math.min(7, Math.max(2.5, (cover.height / cover.width) * 3.2));
      return (
        <div className="absolute inset-0" style={{ background: cover.backdrop }}>
          <div className="screen-window absolute inset-x-[6%] bottom-0 top-[9%] overflow-hidden rounded-t-[10px] border border-b-0 border-white/15 shadow-[0_24px_50px_-12px_rgba(0,0,0,.7)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover.src} alt={cover.alt} loading="lazy" width={cover.width} height={cover.height} className="screen-shot h-full w-full object-cover object-top" style={{ ["--scroll-duration" as string]: `${seconds}s` }} />
          </div>
        </div>
      );
    }
    case "wordmark":
      return (
        <div aria-hidden className="cover-zoom mono absolute inset-0 flex items-center justify-center text-[clamp(3.5rem,9vw,7.5rem)] font-medium tracking-[-.06em]">
          {cover.text}
          {cover.accent && <><span className="text-[#e63a2e]">·</span>{cover.accent}</>}
        </div>
      );
  }
}

/**
 * Mostra o poster parado e toca o vídeo enquanto o mouse está sobre o card.
 * Em touch ou com movimento reduzido, fica só o poster (o vídeo nem é baixado: preload="none").
 */
function VideoCover({ cover, playable }: { cover: Extract<ProjectCover, { kind: "video" }>; playable: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest(".project-card");
    if (!video || !card || !playable) return;
    const play = () => void video.play().catch(() => {});
    const pause = () => video.pause();
    card.addEventListener("pointerenter", play);
    card.addEventListener("pointerleave", pause);
    return () => {
      card.removeEventListener("pointerenter", play);
      card.removeEventListener("pointerleave", pause);
      video.pause();
    };
  }, [playable]);

  return (
    <video
      ref={ref}
      src={cover.src}
      poster={cover.poster}
      aria-label={cover.alt}
      muted
      loop
      playsInline
      preload="none"
      className="cover-zoom absolute inset-0 h-full w-full object-cover"
    />
  );
}
