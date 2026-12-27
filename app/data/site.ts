// TODO: configurar SITE_URL no build quando a origem pública for confirmada.
function getOrigin(value?: string) {
  if (!value) return undefined;
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.href !== url.origin + "/") {
    throw new Error("SITE_URL deve ser uma origem HTTP(S) sem caminhos, parâmetros ou credenciais.");
  }
  return url;
}

export const site = getOrigin(process.env.SITE_URL);
