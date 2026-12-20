import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HARVEST_CHAPTERS, LAB_SPECTRUM_POINTS, type HarvestChapter } from '../data/saffron';
import { toPersianDigits } from '../utils/saffronMath';

gsap.registerPlugin(ScrollTrigger);

function LabSpectrumCard() {
  return (
    <div className="flex h-full min-h-[260px] flex-col justify-between bg-[#150b0e] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 border-b border-[#f5cd78]/12 pb-4">
        <span className="text-xs font-medium text-[#f5cd78]">نمودار طیف‌سنجی مرجع</span>
        <span className="tabular-fa text-xs text-[#bfa99a]">استاندارد ISO 3632</span>
      </div>

      {/* Bespoke Inline SVG Absorption Curve */}
      <svg
        viewBox="0 0 420 170"
        className="my-4 w-full overflow-visible"
        role="img"
        aria-label="نمودار جذب طیف‌سنجی پیکروکروسین، سافرانال و کروسین"
      >
        <defs>
          <linearGradient id="spectrumFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8aa3d" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#b81d2c" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="spectrumStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b81d2c" />
            <stop offset="50%" stopColor="#e8aa3d" />
            <stop offset="100%" stopColor="#f5cd78" />
          </linearGradient>
        </defs>

        {/* Horizontal hairlines */}
        <line x1="20" y1="140" x2="400" y2="140" stroke="rgba(245,205,120,0.16)" strokeWidth="1" />
        <line x1="20" y1="95" x2="400" y2="95" stroke="rgba(245,205,120,0.08)" strokeDasharray="3 5" strokeWidth="1" />
        <line x1="20" y1="50" x2="400" y2="50" stroke="rgba(245,205,120,0.08)" strokeDasharray="3 5" strokeWidth="1" />

        {/* Filled Area Curve */}
        <path
          d="M 20 140 C 55 138, 72 68, 92 68 C 115 68, 148 128, 185 118 C 206 112, 214 96, 228 96 C 248 96, 268 128, 294 114 C 318 100, 326 24, 344 24 C 362 24, 376 132, 400 140 Z"
          fill="url(#spectrumFill)"
        />

        {/* Crisp Line Stroke */}
        <path
          className="spectrum-path"
          d="M 20 140 C 55 138, 72 68, 92 68 C 115 68, 148 128, 185 118 C 206 112, 214 96, 228 96 C 248 96, 268 128, 294 114 C 318 100, 326 24, 344 24 C 362 24, 376 132, 400 140"
          fill="none"
          stroke="url(#spectrumStroke)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Peak Nodes */}
        <circle cx="92" cy="68" r="4.5" fill="#b81d2c" stroke="#f4ece2" strokeWidth="1.5" />
        <circle cx="228" cy="96" r="4.5" fill="#e8aa3d" stroke="#f4ece2" strokeWidth="1.5" />
        <circle cx="344" cy="24" r="5" fill="#f5cd78" stroke="#0c0708" strokeWidth="2" />

        {/* Labels */}
        <text x="92" y="54" textAnchor="middle" direction="ltr" fill="#f4ece2" fontSize="11" fontFamily="Vazirmatn">
          257 nm
        </text>
        <text x="228" y="82" textAnchor="middle" direction="ltr" fill="#f4ece2" fontSize="11" fontFamily="Vazirmatn">
          330 nm
        </text>
        <text x="344" y="13" textAnchor="middle" direction="ltr" fill="#f5cd78" fontSize="12" fontWeight="700" fontFamily="Vazirmatn">
          440 nm
        </text>
      </svg>

      <div className="grid grid-cols-3 gap-4 border-t border-[#f5cd78]/12 pt-4">
        {LAB_SPECTRUM_POINTS.map((point) => (
          <div key={point.wavelength}>
            <p className="text-xs text-[#bfa99a]">{point.compound}</p>
            <p className="tabular-fa mt-1 text-lg font-bold text-[#f4ece2]">
              {toPersianDigits(point.peakValue)}
            </p>
            <p className="text-[11px] text-[#c4b09f]">{point.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChapterCard({
  chapter,
  failedMap,
  onImgError,
}: {
  chapter: HarvestChapter;
  failedMap: Record<string, boolean>;
  onImgError: (id: string) => void;
}) {
  return (
    <article className="harvest-card grid h-full w-full grid-cols-1 overflow-hidden hairline-border bg-[#140a0d] lg:grid-cols-12">
      <div className="relative overflow-hidden bg-[#1a0d11] lg:col-span-7">
        {chapter.isLabVisual ? (
          <LabSpectrumCard />
        ) : chapter.image && !failedMap[chapter.id] ? (
          <img
            src={chapter.image}
            alt={chapter.alt ?? chapter.title}
            referrerPolicy="no-referrer"
            onError={() => onImgError(chapter.id)}
            className="harvest-card-img h-64 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 lg:h-full"
          />
        ) : (
          <div className="flex h-64 items-center justify-center bg-gradient-to-br from-[#2a0f16] to-[#0c0708] p-8 text-center lg:h-full">
            <span className="font-editorial text-2xl text-[#f5cd78]">{chapter.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-11">
        <div>
          <div className="flex items-center gap-3 text-xs text-[#c4b09f]">
            <span className="tabular-fa font-bold text-[#f5cd78]">{chapter.number}</span>
            <span aria-hidden="true">/</span>
            <span>{chapter.kicker}</span>
          </div>

          <h3 className="font-editorial mt-5 text-2xl font-bold leading-snug text-[#f4ece2] sm:text-3xl">
            {chapter.title}
          </h3>

          <p className="mt-5 text-sm leading-8 text-[#d4c2b3] sm:text-[15px]">
            {chapter.description}
          </p>
        </div>

        <p className="mt-8 border-t border-[#f5cd78]/12 pt-5 text-xs font-medium text-[#f5cd78]">
          {chapter.detail}
        </p>
      </div>
    </article>
  );
}

export function HarvestJourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const handleImgError = (id: string) => {
    setFailedMap((prev) => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const totalSlides = HARVEST_CHAPTERS.length;
      const getShift = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        // In RTL layout, shifting right-to-left means positive X brings offscreen-left items into view
        x: () => getShift(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getShift() * 1.15}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(totalSlides - 1, Math.floor(self.progress * totalSlides));
            setActiveChapter(idx);
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        tween.kill();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.utils.toArray<HTMLElement>('.harvest-mobile-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const handleJumpChapter = (index: number) => {
    setActiveChapter(index);
    const st = scrollTriggerRef.current;
    if (st) {
      const targetProgress = index / Math.max(1, HARVEST_CHAPTERS.length - 1);
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="harvest-story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0c0708] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#f5cd78]">فصل نخست · از مزرعه تا آزمایشگاه</p>
            <h2
              className="font-editorial mt-3 font-bold text-[#f4ece2]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)', textWrap: 'balance' }}
            >
              چهار گام تا خلوص مطلق
            </h2>
          </div>

          {/* Desktop interactive chapter selector */}
          <div
            role="tablist"
            aria-label="فصل‌های برداشت زعفران"
            className="hidden items-center gap-2 lg:flex"
          >
            {HARVEST_CHAPTERS.map((ch, idx) => {
              const active = activeChapter === idx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleJumpChapter(idx)}
                  className={`tabular-fa whitespace-nowrap shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] ${
                    active
                      ? 'bg-[#e8aa3d] text-[#140a08]'
                      : 'border border-[#f5cd78]/20 text-[#d4c2b3] hover:border-[#f5cd78]/50 hover:text-[#f4ece2]'
                  }`}
                >
                  {ch.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="hidden lg:block lg:w-full lg:overflow-visible">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-8 px-10 will-change-transform"
        >
          {HARVEST_CHAPTERS.map((chapter) => (
            <div key={chapter.id} className="w-[74vw] max-w-[980px] shrink-0">
              <ChapterCard
                chapter={chapter}
                failedMap={failedMap}
                onImgError={handleImgError}
              />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-[1380px] px-10">
          <div className="h-px w-full overflow-hidden bg-[#f5cd78]/14">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-right bg-gradient-to-l from-[#f5cd78] to-[#b81d2c]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Stacked Responsive Flow */}
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-7 px-6 lg:hidden">
        {HARVEST_CHAPTERS.map((chapter) => (
          <div key={chapter.id} className="harvest-mobile-card">
            <ChapterCard
              chapter={chapter}
              failedMap={failedMap}
              onImgError={handleImgError}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
