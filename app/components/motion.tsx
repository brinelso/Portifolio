"use client";

import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, Copy, X } from "lucide-react";

const spring = { stiffness: 220, damping: 24 };

export function Frame({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = ref.current;
    const card = frame?.closest("article");
    if (!card || !frame || reduce) return;
    // O botão de detalhes cobre o cartão. Só a moldura sob o cursor se move.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reset = () => {
      x.set(0);
      y.set(0);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      const box = frame.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      if (px < 0 || px > 1 || py < 0 || py > 1) return reset();
      x.set(2 - 4 * py);
      y.set(4 * px - 2);
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", reset);
    return () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", reset);
    };
  }, [reduce, x, y]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="frame" ref={ref}>
          <m.div
            className="media"
            style={reduce ? undefined : { rotateX: x, rotateY: y, transformPerspective: 1000 }}
          >
            {children}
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
