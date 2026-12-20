import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'gold' | 'crimson';
  phase: number;
  isFilament: boolean;
  angle: number;
  spin: number;
  length: number;
}

interface PollenFieldCanvasProps {
  scrollVelocityRef?: React.MutableRefObject<number>;
}

export function PollenFieldCanvas({ scrollVelocityRef }: PollenFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animFrame = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const particles: Particle[] = [];

    const createParticles = () => {
      particles.length = 0;
      const count = width < 768 ? 28 : 54;
      for (let i = 0; i < count; i++) {
        const isFilament = i % 9 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -0.18 - Math.random() * 0.32,
          radius: isFilament ? 1.5 : 0.8 + Math.random() * 1.9,
          alpha: isFilament ? 0.24 + Math.random() * 0.22 : 0.16 + Math.random() * 0.38,
          hue: isFilament ? 'crimson' : 'gold',
          phase: Math.random() * Math.PI * 2,
          isFilament,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.006,
          length: 14 + Math.random() * 18,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 420);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let tick = 0;
    const render = () => {
      tick += 0.014;
      const scrollBoost = scrollVelocityRef ? Math.max(-3.5, Math.min(3.5, scrollVelocityRef.current * 0.04)) : 0;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx + Math.sin(tick + p.phase) * 0.22;
        p.y += p.vy - Math.abs(scrollBoost) * 0.65;
        p.angle += p.spin;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.1 && distSq < 15000) {
            const dist = Math.sqrt(distSq);
            const force = (122 - dist) / 122;
            p.x += (dx / dist) * force * 1.45;
            p.y += (dy / dist) * force * 1.45;
          }
        }

        if (p.y < -40) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        if (p.isFilament) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.beginPath();
          ctx.moveTo(-p.length * 0.5, 0);
          ctx.quadraticCurveTo(0, Math.sin(tick + p.phase) * 5.5, p.length * 0.5, 1.5);
          ctx.strokeStyle = `rgba(184, 29, 44, ${p.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.length * 0.5, 1.5, 1.25, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 205, 120, ${(p.alpha * 0.9).toFixed(3)})`;
          ctx.fill();
          ctx.restore();
        } else {
          const twinkle = 0.72 + Math.sin(tick * 2.1 + p.phase) * 0.28;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 205, 120, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }
      }

      animFrame = window.requestAnimationFrame(render);
    };

    animFrame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [scrollVelocityRef]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="pollen-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
