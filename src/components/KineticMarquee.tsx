import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MARQUEE_PHRASES } from '../data/saffron';

interface KineticMarqueeProps {
  scrollVelocityRef: React.MutableRefObject<number>;
}

export function KineticMarquee({ scrollVelocityRef }: KineticMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let offset = 0;
    let rafId = 0;
    let halfWidth = track.scrollWidth / 2;

    const handleResize = () => {
      halfWidth = track.scrollWidth / 2;
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      const velocityBoost = Math.min(Math.abs(scrollVelocityRef.current) * 0.08, 4.2);
      offset += 0.65 + velocityBoost;
      if (halfWidth > 0 && offset >= halfWidth) {
        offset -= halfWidth;
      }
      gsap.set(track, { x: offset });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollVelocityRef]);

  const items = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <section
      aria-label="ارزش‌های زَرخیز"
      className="relative overflow-hidden border-y border-[#f5cd78]/12 bg-[#12090b] py-5"
    >
      <div
        ref={trackRef}
        className="marquee-track flex items-center gap-12 whitespace-nowrap text-sm font-medium text-[#d4b898] sm:text-base"
      >
        {items.map((phrase, idx) => (
          <div key={`${phrase}-${idx}`} className="flex shrink-0 items-center gap-12">
            <span className="font-editorial text-lg tracking-normal text-[#f4ece2] sm:text-xl">
              {phrase}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-[#e8aa3d]/70"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
