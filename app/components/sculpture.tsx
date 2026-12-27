"use client";

import Image from "next/image";
import { Shuffle } from "lucide-react";
import { useEffect, useRef } from "react";

const count = 252;
const turn = 2 * Math.PI;
const { cos, sin } = Math;
const names = ["Nó", "Infinito", "Órbita", "Hélice"];

function curves(i: number) {
  const t = ((i + 0.5) * turn) / count;
  const orbit = 132 + 34 * cos(5 * t);
  return [
    [62 * (sin(t) + 2 * sin(2 * t)), 16 + 49 * (cos(t) - 2 * cos(2 * t)), -75 * sin(3 * t)],
    [166 * sin(t), 88 * sin(2 * t), 94 * cos(t)],
    [orbit * sin(t), orbit * cos(t) * 0.78, 66 * sin(5 * t)],
    [114 * sin(2 * t) + 58 * sin(5 * t), 82 * cos(2 * t) - 48 * cos(5 * t), 82 * sin(3 * t)],
  ];
}

function animate(button: HTMLButtonElement, canvas: HTMLCanvasElement, label: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const samples = Array.from({ length: count }, (_, i) => curves(i));
  const points = samples.map(() => ({ x: 0, y: 0, z: 0, r: 0 }));
  const order = points.map((_, i) => i);
  const weights = [1, 0, 0, 0];
  let resting = 0,
    target = 0,
    hover = false,
    visible = false;
  let px = 0,
    py = 0,
    x = 0,
    y = 0,
    force = 0;
  let pulseStart = performance.now();
  let frame = 0,
    previous = 0;

  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    if (!ctx) return;
    frame = 0;
    const dt = Math.min(now - previous, 40);
    previous = now;
    const ease = reduced.matches ? 1 : 1 - Math.exp(-dt / 202);
    weights.forEach((w, i) => (weights[i] = w + (Number(i === target) - w) * ease));
    const active = hover && !reduced.matches;
    force += (Number(active) - force) * ease;
    x += (px - x) * Math.min(1, ease * 2);
    y += (py - y) * Math.min(1, ease * 2);
    const time = now * 0.002;
    // Uma onda percorre o nó na entrada e a cada toque. O repouso não usa CPU.
    const progress = reduced.matches ? 1 : Math.min(1, Math.max(0, now - pulseStart) / 1850);
    const pulse = progress === 1 ? 0 : sin(Math.PI * progress) ** 2;
    const tilt = pulse * 0.21 + force * (x * 0.5 + 0.13 * sin(time));
    const pitch = force * (y * 0.44 + 0.17 * cos(time));
    const ct = cos(tilt),
      st = sin(tilt),
      cp = cos(pitch),
      sp = sin(pitch);
    let scale = 1;
    for (let i = 0; i < count; i++) {
      const p = points[i];
      let u = 0,
        v = 0,
        w = 0;
      for (let k = 0; k < weights.length; k++) {
        const sample = samples[i][k];
        u += weights[k] * sample[0];
        v += weights[k] * sample[1];
        w += weights[k] * sample[2];
      }
      const z = w * ct - u * st;
      const wave = sin((3 * turn * i) / count - time * 2);
      p.x = u * ct + w * st;
      p.y = v * cp + z * sp + force * 13 * wave;
      p.z = z * cp - v * sp;
      // A vizinhança do cursor acompanha a mão e engrossa o tubo.
      const dx = x * 236 - p.x,
        dy = y * 186 - p.y;
      const pull = force * Math.exp(-(dx * dx + dy * dy) / 16800);
      p.x += 0.54 * pull * dx;
      p.y += 0.54 * pull * dy;
      p.r = 56 - 13 * force + 10 * wave * force + 28 * pull + 14 * pulse * wave;
      scale = Math.min(scale, 243 / (Math.abs(p.x) + p.r), 195 / (Math.abs(p.y) + p.r));
    }
    order.sort((a, b) => points[a].z - points[b].z);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    const unit = (canvas.width / 500) * scale;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(unit, unit);
    ctx.lineWidth = Math.max(1.7, 0.9 / unit);
    ctx.fillStyle = "#0b0b0a";
    ctx.strokeStyle = "#ff4234";
    // Cada seção é perpendicular à tangente local da curva, inclusive na transição.
    for (const i of order) {
      const p = points[i],
        a = points[(i + count - 1) % count],
        b = points[(i + 1) % count];
      const dx = b.x - a.x,
        dy = b.y - a.y,
        dz = b.z - a.z;
      const radius = (p.r * Math.abs(dz)) / (Math.hypot(dx, dy, dz) || 1);
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, radius, p.r, Math.atan2(dy, dx), 0, turn);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    canvas.hidden = false;
    if (progress < 1 || active || force > 0.001 || weights[target] < 0.999) schedule();
  }
  function choose(index: number) {
    target = index % names.length;
    label.textContent = names[target];
    schedule();
  }
  function move(event: PointerEvent) {
    if (event.pointerType === "touch" || reduced.matches) return;
    const box = button.getBoundingClientRect();
    px = (2 * (event.clientX - box.left)) / box.width - 1;
    py = (2 * (event.clientY - box.top)) / box.height - 1;
    if (!hover) {
      hover = true;
      choose(resting + 1);
    }
  }
  function leave() {
    hover = false;
    choose(resting);
  }
  function cycle() {
    pulseStart = performance.now();
    resting = (target + 1) % names.length;
    choose(resting);
  }
  const resize = new ResizeObserver(([entry]) => {
    const w = Math.round(entry.contentRect.width * Math.min(devicePixelRatio, 2.5));
    if (w > 0) {
      canvas.width = w;
      canvas.height = Math.round(0.8 * w);
      schedule();
    }
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else leave();
  });
  resize.observe(button);
  observer.observe(button);
  button.addEventListener("pointerenter", move);
  button.addEventListener("pointermove", move);
  button.addEventListener("pointerleave", leave);
  button.addEventListener("click", cycle);
  reduced.addEventListener("change", leave);
  window.addEventListener("blur", leave);
  return () => {
    resize.disconnect();
    observer.disconnect();
    cancelAnimationFrame(frame);
    button.removeEventListener("pointerenter", move);
    button.removeEventListener("pointermove", move);
    button.removeEventListener("pointerleave", leave);
    button.removeEventListener("click", cycle);
    reduced.removeEventListener("change", leave);
    window.removeEventListener("blur", leave);
  };
}

export function Sculpture() {
  const button = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (button.current && canvas.current && label.current)
      return animate(button.current, canvas.current, label.current);
  }, []);
  return (
    <button
      className="sculpture"
      ref={button}
      type="button"
      aria-label="Mudar forma da escultura"
      title="Mudar forma"
    >
      <i />
      <i />
      <i />
      <i />
      <Image src="/forma.svg" alt="" width={500} height={400} priority fetchPriority="high" unoptimized />
      <canvas ref={canvas} hidden aria-hidden />
      <span className="shape-label mono">
        <Shuffle size={15} aria-hidden />
        <span ref={label} aria-live="polite">
          {names[0]}
        </span>
      </span>
    </button>
  );
}
