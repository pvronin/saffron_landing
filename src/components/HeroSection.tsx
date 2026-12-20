import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownLeft } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/saffron';
import { PollenFieldCanvas } from './PollenFieldCanvas';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreHarvest: () => void;
  onOpenRequestModal: () => void;
  scrollVelocityRef: React.MutableRefObject<number>;
}

export function HeroSection({
  onExploreHarvest,
  onOpenRequestModal,
  scrollVelocityRef,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isAutostart = new URLSearchParams(window.location.search).get('autostart') === '1';

    const ctx = gsap.context(() => {
      if (!prefersReduced && !isAutostart) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.fromTo(
          curtainRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }
        )
          .fromTo(
            imgRef.current,
            { scale: 1.18, opacity: 0.72 },
            { scale: 1.03, opacity: 1, duration: 1.25, ease: 'power3.out' },
            0.12
          )
          .fromTo(
            '.hero-stagger',
            { y: 34, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78, stagger: 0.1 },
            0.38
          );
      } else {
        gsap.set(curtainRef.current, { clipPath: 'inset(0% 0% 100% 0%)' });
        gsap.set('.hero-stagger', { y: 0, opacity: 1 });
      }

      if (!prefersReduced) {
        // Scroll-driven parallax depth on hero photography and typography
        gsap.to(mediaWrapRef.current, {
          yPercent: 18,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        });

        gsap.to(copyRef.current, {
          yPercent: -16,
          opacity: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0c0708] pt-16"
    >
      {/* Opening Split Curtain Layer (animates away swiftly on load) */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-[#0c0708]"
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      >
        <span className="font-editorial text-4xl font-bold text-[#f5cd78] sm:text-5xl">
          زَرخیز
        </span>
      </div>

      {/* Full-bleed Parallax Saffron Macro Photography */}
      <div ref={mediaWrapRef} className="absolute inset-0 will-change-transform">
        {!imgFailed ? (
          <img
            ref={imgRef}
            src={MEDIA_ASSETS.heroMacro}
            alt="رشته‌های زعفران سرخ قائنات با درخشش غبار طلایی در فضای تیره"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-left sm:object-center will-change-transform"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_25%_45%,rgba(184,29,44,0.45),rgba(12,7,8,1)_70%)]" />
        )}

        {/* Measured Contrast Scrim keeping text WCAG AA+ crisp on RTL right side */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#0c0708]/95 via-[#0c0708]/58 to-[#0c0708]/8"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0c0708] via-transparent to-[#0c0708]/55"
        />
      </div>

      {/* Interactive Golden Pollen & Crimson Filament Canvas */}
      <PollenFieldCanvas scrollVelocityRef={scrollVelocityRef} />

      {/* Hero Editorial Content */}
      <div
        ref={copyRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-6 py-20 lg:px-10 will-change-transform"
      >
        <div className="max-w-2xl">
          <p className="hero-stagger mb-5 text-xs font-medium tracking-wide text-[#f5cd78] sm:text-sm">
            برداشت پاییزی ۱۴۰۵ · قائنات، خراسان جنوبی
          </p>

          <h1
            className="hero-stagger font-editorial text-[#f4ece2] font-bold leading-[1.22]"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.4rem)',
              textWrap: 'balance',
            }}
          >
            طلای سرخِ کوهستان، با عطرِ دست‌چینِ سپیده‌دم
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-8 text-[#d4c2b3] sm:text-lg">
            زعفران سوپرنگین زَرخیز در سردترین صبح‌های پاییز قائن چیده می‌شود، در سایه خشک می‌گردد و با برگه آزمون آزمایشگاهی ایزو ۳۶۳۲ راهی خانه شما می‌شود.
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton
              type="button"
              onClick={onExploreHarvest}
              className="btn-saffron-primary inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full px-7 py-3.5 text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0708]"
            >
              <span>سفر برداشت تا عطر</span>
              <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenRequestModal}
              className="nav-link-underline whitespace-nowrap shrink-0 py-2 text-sm font-medium text-[#f4ece2] transition-colors hover:text-[#f5cd78] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78]/70 rounded-sm"
            >
              سفارش نمونه آزمایشی
            </button>
          </div>

          {/* Unboxed quiet heritage facts — Zero-Pill discipline */}
          <dl className="hero-stagger mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#f5cd78]/15 pt-7">
            <div>
              <dt className="text-xs text-[#bfa99a]">قدرت رنگ‌دهی کروسین</dt>
              <dd className="tabular-fa mt-1.5 text-2xl font-bold text-[#f4ece2]">۲۷۴</dd>
            </div>
            <div>
              <dt className="text-xs text-[#bfa99a]">رطوبت کنترل‌شده</dt>
              <dd className="tabular-fa mt-1.5 text-2xl font-bold text-[#f4ece2]">۸.۴٪</dd>
            </div>
            <div>
              <dt className="text-xs text-[#bfa99a]">ارتفاع مزارع</dt>
              <dd className="tabular-fa mt-1.5 text-2xl font-bold text-[#f4ece2]">۱۴۸۰ متر</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Subtle Scroll Cue at bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 hidden justify-center sm:flex">
        <div className="flex flex-col items-center gap-2 text-xs text-[#c4b09f]">
          <span>برای ادامه پیمایش کنید</span>
          <span className="h-8 w-px bg-gradient-to-b from-[#f5cd78]/70 to-transparent" />
        </div>
      </div>
    </section>
  );
}
