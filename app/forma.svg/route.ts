// Projeção ortográfica de seções circulares ao longo de uma curva espacial.
// A geração ocorre no build, sem canvas, animação contínua ou JS no navegador.
export const dynamic = "force-static";

function section(t: number) {
  const { sin, cos, atan2, hypot, PI } = Math;
  const x = 250 + 62 * (sin(t) + 2 * sin(2 * t));
  const y = 216 + 49 * (cos(t) - 2 * cos(2 * t));
  const z = -75 * sin(3 * t);
  const dx = 62 * (cos(t) + 4 * cos(2 * t));
  const dy = 49 * (4 * sin(2 * t) - sin(t));
  const dz = -225 * cos(3 * t);
  const angle = (atan2(dy, dx) * 180) / PI;
  const radius = (56 * Math.abs(dz)) / hypot(dx, dy, dz);
  const transform = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`;
  return { z, ellipse: `<ellipse transform="${transform}" rx="${radius.toFixed(1)}" ry="56"/>` };
}

export function GET() {
  const count = 252;
  const rings = Array.from({ length: count }, (_, i) => section(((i + 0.5) * 2 * Math.PI) / count));
  const paths = rings
    .sort((a, b) => a.z - b.z)
    .map((ring) => ring.ellipse)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 400"><g fill="#0b0b0a" stroke="#ff4234" stroke-width="1.7">${paths}</g></svg>`;
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" },
  });
}
