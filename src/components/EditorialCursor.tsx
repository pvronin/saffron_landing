import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function EditorialCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' });

    let revealed = false;

    const onMove = (e: MouseEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.25 });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="tab"], input, select, textarea');
      if (interactive) {
        gsap.to(ring, {
          scale: 1.55,
          borderColor: 'rgba(245, 205, 120, 0.72)',
          duration: 0.22,
          ease: 'power2.out',
        });
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="tab"], input, select, textarea');
      if (interactive) {
        gsap.to(ring, {
          scale: 1,
          borderColor: 'rgba(245, 205, 120, 0.32)',
          duration: 0.22,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-9 w-9 rounded-full border border-[#f5cd78]/35 lg:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden h-1.5 w-1.5 rounded-full bg-[#f5cd78] lg:block"
      />
    </>
  );
}
