export type Message = {
  name: string;
  email: string;
  message: string;
};

export function formatMessage({ name, email, message }: Message) {
  return message.trim() + "\n\n" + name.trim() + "\n" + email.trim();
}

export const subject = "Contato pelo portfólio de João Gabriel";
