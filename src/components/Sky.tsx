import React, { useEffect, useRef } from 'react';
import { useMotion } from '../lib/preferences';

const FRAME = 1000 / 30;
const TILT = -0.24;
/** Orbits as shares of the band's width, with how long one pass takes and how many satellites share it. */
const ORBITS = [
  { r: 0.44, seconds: 95, train: 5, offset: 0.62 },
  { r: 0.6, seconds: 140, train: 1, offset: 0.7 },
  { r: 0.76, seconds: 180, train: 7, offset: 0.55 },
];

/**
 * The night behind a band: far stars that shimmer, orbits, and satellites passing along them.
 * It draws at 30 frames a second, rests when off screen, and stands still for people who prefer less motion.
 */
export default function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [motion, setMotion] = useMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const band = canvas.parentElement!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const style = getComputedStyle(canvas);
    const [dust, mint] = [style.getPropertyValue('--cs-band-ink'), style.getPropertyValue('--cs-mint')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stars = Array.from({ length: 170 }, () => {
      const depth = Math.random() ** 2;
      return { x: Math.random(), y: Math.random(), depth, size: 0.4 + depth * 1.1, phase: Math.random() * 6.3, speed: 0.25 + Math.random() * 0.5 };
    });
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;
    const look = { x: 0, y: 0, toX: 0, toY: 0 };

    const draw = (ms: number) => {
      const t = ms / 1000;
      look.x += (look.toX - look.x) * 0.05;
      look.y += (look.toY - look.y) * 0.05;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = dust;
      const amount = Math.min(stars.length, Math.round((width * height) / 4200));
      for (const s of stars.slice(0, amount)) {
        ctx.globalAlpha = (0.2 + s.depth * 0.45) * (0.72 + 0.28 * Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        // Near stars drift and follow the pointer a little more than far ones.
        ctx.arc(((s.x * width + t * s.depth * 1.6) % width) + look.x * s.depth * 14, s.y * height + look.y * s.depth * 10, s.size, 0, 6.3);
        ctx.fill();
      }
      const size = Math.max(width, 720);
      const [cx, cy] = [width * 0.76, height * 1.12];
      for (const o of ORBITS) {
        const [rx, ry] = [size * o.r, size * o.r * 0.62];
        ctx.globalAlpha = 0.12;
        ctx.strokeStyle = dust;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, TILT, 0, 6.3);
        ctx.stroke();
        const head = (o.offset + t / o.seconds) * Math.PI * 2;
        // The light each satellite leaves behind.
        ctx.strokeStyle = mint;
        for (let k = 0; k < 8; k++) {
          ctx.globalAlpha = 0.3 * (1 - k / 8);
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, TILT, head - (k + 1) * 0.018, head - k * 0.018);
          ctx.stroke();
        }
        ctx.fillStyle = mint;
        for (let k = 0; k < o.train; k++) {
          const a = head - k * 0.03;
          const [ex, ey] = [rx * Math.cos(a), ry * Math.sin(a)];
          ctx.globalAlpha = 0.9 - k * 0.1;
          ctx.beginPath();
          ctx.arc(cx + ex * Math.cos(TILT) - ey * Math.sin(TILT), cy + ex * Math.sin(TILT) + ey * Math.cos(TILT), 1.6, 0, 6.3);
          ctx.fill();
        }
      }
    };

    /** Now and then, one shooting star. */
    const meteor = (t: number) => {
      const age = (t % 19) - 6;
      if (age < 0 || age > 1.1) return;
      const n = Math.floor(t / 19);
      const x = width * (0.35 + ((n * 0.37) % 0.55)) - age * width * 0.22;
      const y = height * (0.05 + ((n * 0.23) % 0.25)) + age * height * 0.3;
      const tail = ctx.createLinearGradient(x, y, x + 90, y - 52);
      tail.addColorStop(0, dust);
      tail.addColorStop(1, 'transparent');
      ctx.globalAlpha = 0.75 * Math.sin((age / 1.1) * Math.PI);
      ctx.strokeStyle = tail;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 90, y - 52);
      ctx.stroke();
    };

    const tick = (ms: number) => {
      frame = requestAnimationFrame(tick);
      if (ms - last < FRAME - 2) return;
      last = ms;
      draw(ms);
      meteor(ms / 1000);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (motion === 'on' && !reduced.matches && visible) frame = requestAnimationFrame(tick);
      else draw(last);
    };
    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = band.clientWidth;
      height = band.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw(last);
    });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    const follow = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      look.toX = e.clientX / window.innerWidth - 0.5;
      look.toY = e.clientY / window.innerHeight - 0.5;
    };
    resize.observe(band);
    seen.observe(band);
    band.addEventListener('pointermove', follow);
    reduced.addEventListener('change', run);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      band.removeEventListener('pointermove', follow);
      reduced.removeEventListener('change', run);
    };
  }, [motion]);

  return (
    <>
      <canvas ref={ref} className="sky" aria-hidden="true" />
      <button className="motion-switch" onClick={() => setMotion(motion === 'on' ? 'off' : 'on')}>
        {motion === 'on' ? 'Pause sky' : 'Play sky'}
      </button>
    </>
  );
}
