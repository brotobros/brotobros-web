"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * A spiral galaxy drawn with code glyphs, rendered on a 2D canvas.
 * Glyphs are pre-rendered to sprites once, so each frame is just drawImage calls.
 * Pauses when off-screen or when the tab is hidden; draws a single still frame
 * for visitors who prefer reduced motion.
 */

const GLYPHS = ["{", "}", "<", ">", "/", ";", "0", "1", "=", "(", ")", "[", "]", "*", "+", "#", "&", "$"];
// core → outer: snow, aurora, magenta, orchid, violet
const PALETTE = ["#f5f3fa", "#2ee6d6", "#f2389c", "#b026e8", "#7b2ff7"];
const SPRITE = 64;
const ARMS = 3;
const TWIST = 4.4;
const TILT = 0.42;
const ROTATION = -0.32;

type Particle = {
  r: number;
  a: number;
  speed: number;
  size: number;
  alpha: number;
  color: number;
  /** Index into GLYPHS, or -1 for a soft dust dot. */
  glyph: number;
  twinkle: number;
};

function gaussian() {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function pickColor(r: number) {
  const roll = Math.random();
  if (r < 0.12) return roll < 0.65 ? 0 : 1;
  if (r < 0.35) return roll < 0.45 ? 2 : roll < 0.75 ? 1 : 0;
  if (r < 0.7) return roll < 0.55 ? 3 : 2;
  return roll < 0.7 ? 4 : 3;
}

function buildParticles(glyphCount: number, dustCount: number): Particle[] {
  const particles: Particle[] = [];
  const total = glyphCount + dustCount;
  for (let i = 0; i < total; i++) {
    const isDust = i >= glyphCount;
    const t = Math.pow(Math.random(), isDust ? 1.1 : 1.3);
    const r = 0.025 + t * 0.975;
    const arm = i % ARMS;
    // Tight arms near the core, looser towards the rim; a few strays fill the gaps.
    const stray = Math.random() < 0.12;
    const spread = gaussian() * (stray ? 0.9 : 0.07 + r * 0.16);
    particles.push({
      r: r * (1 + gaussian() * 0.04),
      a: arm * ((Math.PI * 2) / ARMS) + r * TWIST + spread,
      speed: (0.05 / Math.sqrt(r + 0.04)) * (0.85 + Math.random() * 0.3),
      size: isDust ? 1.5 + Math.random() * 3.5 : (1 - r * 0.35) * (8 + Math.random() * 12),
      alpha: isDust ? 0.25 + Math.random() * 0.5 : (0.45 + Math.random() * 0.55) * (1 - r * 0.3),
      color: pickColor(r),
      glyph: isDust ? -1 : Math.floor(Math.random() * GLYPHS.length),
      twinkle: Math.random() * Math.PI * 2,
    });
  }
  return particles;
}

function buildSprites() {
  return PALETTE.map((color) =>
    GLYPHS.map((glyph) => {
      const canvas = document.createElement("canvas");
      canvas.width = SPRITE;
      canvas.height = SPRITE;
      const ctx = canvas.getContext("2d");
      if (!ctx) return canvas;
      ctx.font = `600 ${SPRITE * 0.56}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = color;
      ctx.shadowBlur = SPRITE * 0.16;
      ctx.fillStyle = color;
      ctx.fillText(glyph, SPRITE / 2, SPRITE / 2 + 1);
      return canvas;
    }),
  );
}

function buildDustSprites() {
  return PALETTE.map((color) => {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.35, color);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
    return canvas;
  });
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

type GalaxyLayout = "hero" | "ambient";

type CodeGalaxyProps = {
  bloom: boolean;
  className?: string;
  /** "hero" fills the home hero; "ambient" is a smaller galaxy tucked to the right for inner pages. */
  layout?: GalaxyLayout;
};

export function CodeGalaxy({ bloom, className, layout = "hero" }: CodeGalaxyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bloomRef = useRef({ active: bloom, start: 0 });

  useEffect(() => {
    if (bloom && !bloomRef.current.active) {
      bloomRef.current = { active: true, start: performance.now() };
    }
  }, [bloom]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    const sprites = buildSprites();
    const dust = buildDustSprites();
    const stars = document.createElement("canvas");
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = false;
    let inView = true;
    let last = performance.now();
    let elapsed = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const drawStars = () => {
      stars.width = width * dpr;
      stars.height = height * dpr;
      const sctx = stars.getContext("2d");
      if (!sctx) return;
      sctx.scale(dpr, dpr);
      const count = Math.round((width * height) / 5200);
      for (let i = 0; i < count; i++) {
        const radius = Math.random() < 0.92 ? Math.random() * 0.9 + 0.2 : Math.random() * 1.4 + 0.8;
        sctx.globalAlpha = 0.15 + Math.random() * 0.55;
        sctx.fillStyle = Math.random() < 0.85 ? "#ffffff" : PALETTE[1 + Math.floor(Math.random() * 4)];
        sctx.beginPath();
        sctx.arc(Math.random() * width, Math.random() * height, radius, 0, Math.PI * 2);
        sctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const mobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const density = layout === "ambient" ? 0.55 : 1;
      const [glyphs, dustCount] = mobile ? [520, 1100] : width < 1280 ? [900, 2000] : [1200, 2600];
      particles = buildParticles(Math.round(glyphs * density), Math.round(dustCount * density));
      drawStars();
      if (!running) render(0);
    };

    const render = (dt: number) => {
      elapsed += dt;
      const mobile = width < 768;
      const ambient = layout === "ambient";
      const radius = ambient
        ? mobile
          ? width * 0.62
          : Math.min(width * 0.34, height * 0.85)
        : mobile
          ? width * 0.85
          : Math.min(width * 0.5, height * 0.95);
      const cx = width * (ambient ? (mobile ? 0.78 : 0.76) : mobile ? 0.55 : 0.64) + pointer.x * 26;
      const cy = height * (ambient ? (mobile ? 0.26 : 0.4) : mobile ? 0.34 : 0.42) + pointer.y * 18;

      const { active, start } = bloomRef.current;
      const progress = reduced ? 1 : active ? easeOutExpo(Math.min(1, (performance.now() - start) / 2600)) : 0;
      const scale = 0.3 + 0.7 * progress;
      const swirl = (1 - progress) * 1.6;
      const tilt = TILT + pointer.y * 0.05;
      const cos = Math.cos(ROTATION + pointer.x * 0.04);
      const sin = Math.sin(ROTATION + pointer.x * 0.04);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(stars, 0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      // Nebula glow behind the core — drawn in a squashed space so it stays elliptical with no edge.
      const glowR = radius * scale * 0.85;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ROTATION);
      ctx.scale(1, tilt * 1.35);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, glowR);
      glow.addColorStop(0, `rgba(255, 240, 255, ${0.6 * progress})`);
      glow.addColorStop(0.08, `rgba(242, 56, 156, ${0.34 * progress})`);
      glow.addColorStop(0.35, `rgba(123, 47, 247, ${0.13 * progress})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(-glowR, -glowR, glowR * 2, glowR * 2);
      ctx.restore();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = p.a + elapsed * p.speed - swirl * (1 - p.r);
        const dist = p.r * radius * scale;
        const lx = Math.cos(angle) * dist;
        const ly = Math.sin(angle) * dist * tilt;
        const x = cx + lx * cos - ly * sin;
        const y = cy + lx * sin + ly * cos;
        const size = p.size * (0.55 + 0.45 * scale);
        if (x < -size || x > width + size || y < -size || y > height + size) continue;

        const twinkle = reduced ? 1 : 0.75 + 0.25 * Math.sin(elapsed * 2.2 + p.twinkle);
        ctx.globalAlpha = p.alpha * twinkle * (0.25 + 0.75 * progress);
        const sprite = p.glyph < 0 ? dust[p.color] : sprites[p.color][p.glyph];
        ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      render(dt);
      frame = requestAnimationFrame(loop);
    };

    const play = () => {
      if (running || reduced || !inView || document.hidden) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibility = () => (document.hidden ? pause() : play());

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) play();
      else pause();
    });
    intersection.observe(canvas);

    resize();
    play();
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      pause();
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [layout]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
