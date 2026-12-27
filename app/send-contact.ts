"use server";

import { profile } from "./data/profile";
import { formatMessage, subject } from "./contact";

// Freio de rajada por instância. O destinatário nunca vem do navegador.
let nextSend = 0;

export async function sendContact(data: FormData) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from || !(data instanceof FormData)) return "unavailable";
  const name = data.get("name"),
    email = data.get("email"),
    message = data.get("message");
  if (
    data.get("website") ||
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    name.length > 80 ||
    /[\r\n]/.test(name) ||
    email.length > 254 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
    !message.trim() ||
    message.length > 1200
  )
    return "invalid";
  if (Date.now() < nextSend) return "busy";
  nextSend = Date.now() + 10000;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: email,
        subject,
        text: formatMessage({ name, email, message }),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok && (await response.json()).id) return "accepted";
  } catch {
    // Não registrar mensagens ou dados pessoais nos logs.
  }
  return "unavailable";
}
