import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INFUSION_STAGES, MEDIA_ASSETS, type InfusionStage } from '../data/saffron';
import { toPersianDigits } from '../utils/saffronMath';

gsap.registerPlugin(ScrollTrigger);

export function InfusionRitualSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const liquidRef = useRef<HTMLDivElement | null>(null);
  const stageTextRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const [stageId, setStageId] = useState<InfusionStage['id']>('5m');
  const [imgFailed, setImgFailed] = useState(false);

  const stage = INFUSION_STAGES.find((s) => s.id === stageId) ?? INFUSION_STAGES[1];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 1.12, yPercent: 6 },
        {
          scale: 1,
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (liquidRef.current) {
      gsap.to(liquidRef.current, {
        scaleY: stage.intensityPercent / 100,
        duration: 0.65,
        ease: 'power3.out',
      });
    }
    if (stageTextRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        stageTextRef.current,
        { y: 12, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.38, ease: 'power2.out' }
      );
    }
  }, [stage]);

  return (
    <section
      id="infusion-ritual"
      ref={sectionRef}
      className="relative border-t border-[#f5cd78]/10 bg-[#0c0708] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-stretch gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Visual Glass Teapot with rising atmospheric steam */}
        <div className="relative overflow-hidden bg-[#140a0d] lg:col-span-6">
          <div className="relative aspect-[4/3] h-full w-full overflow-hidden">
            {!imgFailed ? (
              <img
                ref={photoRef}
                src={MEDIA_ASSETS.infusionGlass}
                alt="قوری شیشه‌ای شفاف در لحظه آزاد شدن رشته‌های طلایی زعفران در آب داغ"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover will-change-transform"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-t from-[#9e1922]/50 via-[#e59429]/20 to-[#0c0708]">
                <span className="font-editorial text-2xl text-[#f5cd78]">آیین دم‌آوری</span>
              </div>
            )}

            {/* Gentle rising steam plumes */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 flex justify-center gap-6">
              <span className="steam-plume h-20 w-10 rounded-full bg-[#f4ece2]/12 blur-2xl" />
              <span className="steam-plume steam-plume-delay-1 h-24 w-12 rounded-full bg-[#f5cd78]/10 blur-2xl" />
              <span className="steam-plume steam-plume-delay-2 h-16 w-8 rounded-full bg-[#f4ece2]/10 blur-xl" />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0708]/75 via-transparent to-transparent"
            />

            {/* Subtle color density bar */}
            <div className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-4 border-t border-[#f4ece2]/20 pt-4 text-xs text-[#f4ece2]">
              <span>غلظت عصاره در این زمان</span>
              <span className="tabular-fa font-bold text-[#f5cd78]">
                {toPersianDigits(stage.intensityPercent)}٪
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Infusion Stage Controller */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium text-[#f5cd78]">فصل سوم · آیین دم‌آوری</p>
          <h2
            className="font-editorial mt-3 font-bold text-[#f4ece2]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)', textWrap: 'balance' }}
          >
            صبر، کلیدِ آزادسازیِ عطر است
          </h2>

          {/* Duration Step Selector */}
          <div
            role="tablist"
            aria-label="زمان دم‌آوری زعفران"
            className="mt-8 flex items-center gap-3"
          >
            {INFUSION_STAGES.map((item) => {
              const active = item.id === stage.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageId(item.id)}
                  className={`tabular-fa whitespace-nowrap shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] ${
                    active
                      ? 'bg-[#e8aa3d] text-[#140a08]'
                      : 'border border-[#f5cd78]/20 text-[#d4c2b3] hover:border-[#f5cd78]/50 hover:text-[#f4ece2]'
                  }`}
                >
                  {item.durationLabel}
                </button>
              );
            })}
          </div>

          {/* Animated Liquid Color Density Vessel */}
          <div className="mt-10 flex items-stretch gap-6">
            <div
              aria-hidden="true"
              className="relative h-44 w-5 shrink-0 overflow-hidden rounded-full border border-[#f5cd78]/20 bg-[#180d10]"
            >
              <div
                ref={liquidRef}
                className="absolute inset-x-0 bottom-0 h-full origin-bottom rounded-full will-change-transform"
                style={{
                  background: `linear-gradient(to top, ${stage.colorTo}, ${stage.colorFrom})`,
                  transform: `scaleY(${stage.intensityPercent / 100})`,
                }}
              />
            </div>

            <div ref={stageTextRef} className="flex flex-col justify-between py-1">
              <div>
                <h3 className="font-editorial text-2xl font-bold text-[#f4ece2]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-8 text-[#d4c2b3] sm:text-base">
                  {stage.description}
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#f5cd78]/12 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#bfa99a]">دمای پیشنهاد‌شده</dt>
                  <dd className="tabular-fa mt-1 text-sm font-medium text-[#f4ece2]">
                    {stage.tempLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#bfa99a]">نمایه عطر و رایحه</dt>
                  <dd className="mt-1 text-sm font-medium text-[#f5cd78]">
                    {stage.aromaCue}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
