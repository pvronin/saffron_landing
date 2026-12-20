import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface TopBarProps {
  onOpenRequestModal: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'harvest-story', label: 'داستان برداشت' },
  { id: 'grade-lab', label: 'عیارسنجی' },
  { id: 'infusion-ritual', label: 'آیین دم‌آوری' },
  { id: 'atelier-footer', label: 'تماس' },
];

export function TopBar({ onOpenRequestModal, onNavigateSection }: TopBarProps) {
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#f5cd78]/12 bg-[#0c0708]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('hero');
          }}
          className="font-editorial whitespace-nowrap shrink-0 text-2xl font-bold tracking-tight text-[#f5cd78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78]/70 rounded-sm"
        >
          زَرخیز
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="پیمایش اصلی"
          className="hidden items-center gap-8 text-sm font-medium text-[#d8c7b8] md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(item.id);
              }}
              className="nav-link-underline whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#f4ece2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78]/70 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <MagneticButton
            type="button"
            onClick={onOpenRequestModal}
            className="btn-saffron-primary whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-xs font-semibold sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0708]"
          >
            درخواست نمونه
          </MagneticButton>
        </div>
      </div>

      {/* Scroll-driven hairline progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[1.5px] w-full origin-right bg-gradient-to-l from-[#e8aa3d] via-[#f5cd78] to-[#b81d2c]"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  );
}
