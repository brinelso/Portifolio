"use client";

import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import type { ProjectCover } from "../data/projects";
import { ArrowRight, Check, Copy, X } from "lucide-react";

const spring = { stiffness: 220, damping: 24 };

export function Frame({ children, cover }: { children: ReactNode; cover: ProjectCover }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const illustration = cover.kind === "type" ? cover.illustration : undefined;

  useEffect(() => {
    const card = ref.current?.closest("article");
    if (!card || reduce) return;
    const allowed = matchMedia("(any-hover: hover) and (prefers-reduced-motion: no-preference)");
    const reset = () => {
      x.set(0);
      y.set(0);
      setActive(false);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !allowed.matches || card.querySelector("dialog[open]")) return;
      const box = card.getBoundingClientRect();
      setActive(true);
      x.set(4 - (8 * (event.clientY - box.top)) / box.height);
      y.set((10 * (event.clientX - box.left)) / box.width - 5);
    };
    card.addEventListener("pointerenter", move);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", reset);
    card.addEventListener("click", reset);
    window.addEventListener("blur", reset);
    allowed.addEventListener("change", reset);
    return () => {
      card.removeEventListener("pointerenter", move);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", reset);
      card.removeEventListener("click", reset);
      window.removeEventListener("blur", reset);
      allowed.removeEventListener("change", reset);
    };
  }, [reduce, x, y]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="frame" ref={ref} data-playing={active && (ready || cover.kind === "capture")}>
          <m.div
            className="media"
            style={reduce ? undefined : { rotateX: x, rotateY: y, transformPerspective: 1000 }}
          >
            {children}
            {illustration && (active || ready) && (
              <div className="preview" aria-hidden>
                <Image {...illustration} alt="" unoptimized onLoad={() => setReady(true)} />
                <span className="play mono">Prévia ilustrativa</span>
              </div>
            )}
            {cover.kind === "gameplay" && active && (
              <video
                aria-hidden
                className="preview"
                muted
                loop
                playsInline
                autoPlay
                poster={cover.poster}
                src={cover.src}
                onPlaying={() => setReady(true)}
              />
            )}
          </m.div>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}

export function Details({ title, video, children }: { title: string; video: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    // O diálogo nativo restaura o foco que estava ativo antes de showModal.
    // Focar aqui inclui navegadores que não focam botões ao clicar.
    trigger.current?.focus({ preventScroll: true });
    ref.current?.showModal();
    heading.current?.focus({ preventScroll: true });
    setOpen(true);
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="text-link details-trigger"
        aria-haspopup="dialog"
        onClick={show}
      >
        Ver detalhes
        <span className="sr-only">
          {" "}
          de {title}
          {video && " e ver gameplay"}
        </span>
        <ArrowRight size={17} aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close();
        }}
        onClose={() => {
          if (!ref.current?.open) setOpen(false);
        }}
      >
        <div className="modal-panel">
          <header className="modal-header">
            <h2 tabIndex={-1} ref={heading}>
              {title}
            </h2>
            <button type="button" className="close" aria-label="Fechar" onClick={() => ref.current?.close()}>
              <X size={22} aria-hidden />
            </button>
          </header>
          {open && <div className="modal-body">{children}</div>}
        </div>
      </dialog>
    </>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("E-mail copiado");
    } catch {
      setMessage("Selecione o endereço para copiar");
    }
  }

  return (
    <div className="copy">
      <button className="text-link" type="button" onClick={copy}>
        {message === "E-mail copiado" ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
        <span>{message || "Copiar e-mail"}</span>
      </button>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
