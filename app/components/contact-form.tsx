"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Mail, Send } from "lucide-react";
import { formatMessage, subject } from "../contact";
import { profile } from "../data/profile";
import { sendContact } from "../send-contact";

type Stage = "write" | "sending" | "preview" | "accepted";

export function ContactForm({ direct }: { direct: boolean }) {
  const [stage, setStage] = useState<Stage>("write");
  const [notice, setNotice] = useState("");
  const [text, setText] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const pending = stage === "sending";
  const href =
    "mailto:" +
    profile.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(text);

  useEffect(() => {
    if (stage === "preview" || stage === "accepted") title.current?.focus({ preventScroll: true });
  }, [stage]);

  function edit() {
    setNotice("");
    setStage("write");
    requestAnimationFrame(() => form.current?.querySelector("input")?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const draft = event.currentTarget;
    const data = new FormData(draft);
    const name = String(data.get("name")).trim(),
      email = String(data.get("email")).trim(),
      message = String(data.get("message")).trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice("Preencha seu nome, um e-mail válido e a mensagem.");
      const field = !name ? "name" : !message ? "message" : "email";
      draft.querySelector<HTMLElement>("[name=" + field + "]")?.focus();
      return;
    }
    setText(formatMessage({ name, email, message }));
    setNotice("");
    if (direct) {
      setStage("sending");
      const result = await sendContact(data).catch(() => "unavailable");
      if (result === "accepted") {
        draft.reset();
        setText("");
        setStage("accepted");
        return;
      }
      if (result === "invalid") {
        setStage("write");
        setNotice("Confira os campos antes de enviar.");
        return;
      }
      setNotice(
        result === "busy"
          ? "Aguarde alguns segundos para tentar de novo ou envie pelo seu e-mail."
          : "Não consegui confirmar o envio. Você pode usar seu aplicativo de e-mail.",
      );
    }
    setStage("preview");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Mensagem copiada.");
    } catch {
      setNotice("Selecione e copie o texto acima.");
    }
  }

  return (
    <div className="contact-form">
      <form
        ref={form}
        hidden={stage === "preview" || stage === "accepted"}
        method="post"
        onSubmit={submit}
        aria-label="Falar com João Gabriel"
      >
        <fieldset disabled={pending}>
          <div className="contact-fields">
            <label>
              Seu nome
              <input required name="name" autoComplete="name" maxLength={80} placeholder="Nome e sobrenome" />
            </label>
            <label>
              Seu e-mail
              <input
                required
                name="email"
                autoComplete="email"
                type="email"
                maxLength={254}
                placeholder="voce@exemplo.com"
              />
            </label>
          </div>
          <label hidden>
            Website
            <input tabIndex={-1} autoComplete="off" name="website" />
          </label>
          <label>
            Mensagem
            <textarea
              name="message"
              rows={5}
              required
              maxLength={1200}
              placeholder="Sobre o que você quer conversar?"
            />
          </label>
          <div className="send-row">
            <button type="submit" className="button primary">
              {direct ? (
                <>
                  {pending ? "Enviando…" : "Enviar mensagem"}
                  <Send size={17} aria-hidden />
                </>
              ) : (
                <>
                  Revisar mensagem
                  <ArrowRight size={17} aria-hidden />
                </>
              )}
            </button>
            {!direct && <small>O envio é feito no seu aplicativo de e-mail.</small>}
          </div>
        </fieldset>
      </form>
      {stage === "preview" && (
        <div className="review">
          <h3 tabIndex={-1} ref={title}>
            Revise sua mensagem
          </h3>
          <p>Para {profile.email}</p>
          <p className="draft">{text}</p>
          <div className="send-row">
            <a className="button primary" href={href}>
              Abrir no e-mail <Mail size={18} aria-hidden />
            </a>
            <button className="text-link" type="button" onClick={copy}>
              <Copy size={16} aria-hidden />
              Copiar mensagem
            </button>
            <button className="text-link" type="button" onClick={edit}>
              Editar
            </button>
          </div>
          <small>Conclua o envio no aplicativo. Se ele não abrir, copie a mensagem.</small>
        </div>
      )}
      {stage === "accepted" && (
        <div className="review">
          <Check color="var(--accent)" size={40} aria-hidden />
          <h3 tabIndex={-1} ref={title}>
            Mensagem enviada. Obrigado!
          </h3>
          <button className="text-link" type="button" onClick={edit}>
            Escrever outra mensagem
          </button>
        </div>
      )}
      <p role="status">{notice}</p>
    </div>
  );
}
