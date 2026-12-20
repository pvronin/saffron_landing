import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA_ASSETS, SAFFRON_GRADES, type SaffronGrade } from '../data/saffron';
import { computeArcDashOffset, toPersianDigits } from '../utils/saffronMath';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface GradeLabSectionProps {
  selectedGradeId: SaffronGrade['id'];
  onSelectGrade: (id: SaffronGrade['id']) => void;
  onRequestGradeSample: (id: SaffronGrade['id']) => void;
}

const ARC_RADIUS = 42;
const ARC_CIRCUMFERENCE = 2 * Math.PI * ARC_RADIUS;

function MetricGauge({
  label,
  value,
  max,
  wavelength,
  accentHex,
}: {
  label: string;
  value: number;
  max: number;
  wavelength: string;
  accentHex: string;
}) {
  const circleRef = useRef<SVGCircleElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const targetOffset = computeArcDashOffset(value, max, ARC_CIRCUMFERENCE);
    if (circleRef.current) {
      gsap.to(circleRef.current, {
        strokeDashoffset: targetOffset,
        duration: 0.72,
        ease: 'power3.out',
      });
    }
    if (numberRef.current) {
      const counter = { current: Number(numberRef.current.dataset.val ?? 0) };
      gsap.to(counter, {
        current: value,
        duration: 0.65,
        ease: 'power2.out',
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent = toPersianDigits(Math.round(counter.current));
          }
        },
        onComplete: () => {
          if (numberRef.current) {
            numberRef.current.dataset.val = String(value);
          }
        },
      });
    }
  }, [value, max]);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex h-28 w-28 items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="50"
            cy="50"
            r={ARC_RADIUS}
            fill="none"
            stroke="rgba(245, 205, 120, 0.12)"
            strokeWidth="5"
          />
          <circle
            ref={circleRef}
            cx="50"
            cy="50"
            r={ARC_RADIUS}
            fill="none"
            stroke={accentHex}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={ARC_CIRCUMFERENCE}
            strokeDashoffset={ARC_CIRCUMFERENCE}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            ref={numberRef}
            data-val={value}
            className="tabular-fa text-2xl font-bold text-[#f4ece2]"
          >
            {toPersianDigits(value)}
          </span>
          <span dir="ltr" className="tabular-fa text-[10px] text-[#bfa99a]">{wavelength}</span>
        </div>
      </div>
      <span className="mt-2.5 text-sm font-medium text-[#f4ece2]">{label}</span>
    </div>
  );
}

export function GradeLabSection({
  selectedGradeId,
  onSelectGrade,
  onRequestGradeSample,
}: GradeLabSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoMaskRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const activeGrade =
    SAFFRON_GRADES.find((g) => g.id === selectedGradeId) ?? SAFFRON_GRADES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoMaskRef.current,
        { clipPath: 'inset(10% 0% 10% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            end: 'top 42%',
            scrub: 0.2,
          },
        }
      );

      gsap.fromTo(
        photoRef.current,
        { scale: 1.18 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!detailPanelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      detailPanelRef.current,
      { y: 14, opacity: 0.35 },
      { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }
    );
  }, [selectedGradeId]);

  return (
    <section
      id="grade-lab"
      ref={sectionRef}
      className="relative border-t border-[#f5cd78]/10 bg-[#12090b] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-stretch gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Right Column (in RTL first): Interactive Grade Comparator */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#f5cd78]">فصل دوم · مقایسه انواع کلاله</p>
            <h2
              className="font-editorial mt-3 font-bold text-[#f4ece2]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)', textWrap: 'balance' }}
            >
              هر رده، امضای عطر و رنگ خود را دارد
            </h2>

            {/* Segmented Interactive Control */}
            <div
              role="tablist"
              aria-label="انتخاب نوع زعفران"
              className="mt-8 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#f5cd78]/18 bg-[#0c0708] p-1.5"
            >
              {SAFFRON_GRADES.map((grade) => {
                const isActive = grade.id === activeGrade.id;
                return (
                  <button
                    key={grade.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectGrade(grade.id)}
                    className={`whitespace-nowrap shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] ${
                      isActive
                        ? 'bg-[#e8aa3d] text-[#140a08]'
                        : 'text-[#d4c2b3] hover:text-[#f4ece2]'
                    }`}
                  >
                    {grade.name}
                  </button>
                );
              })}
            </div>

            <div ref={detailPanelRef} className="mt-10">
              <p className="text-sm font-medium" style={{ color: activeGrade.accentHex }}>
                {activeGrade.subtitle}
              </p>
              <p className="mt-3 max-w-2xl text-base leading-8 text-[#d4c2b3]">
                {activeGrade.summary}
              </p>

              {/* 3 Animated ISO 3632 SVG Arc Gauges */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-y border-[#f5cd78]/12 py-8 sm:gap-8">
                <MetricGauge
                  label="کروسین (رنگ‌دهی)"
                  value={activeGrade.crocin}
                  max={300}
                  wavelength="440 nm"
                  accentHex={activeGrade.accentHex}
                />
                <MetricGauge
                  label="سافرانال (عطر)"
                  value={activeGrade.safranal}
                  max={50}
                  wavelength="330 nm"
                  accentHex={activeGrade.accentHex}
                />
                <MetricGauge
                  label="پیکروکروسین (طعم)"
                  value={activeGrade.picrocrocin}
                  max={120}
                  wavelength="257 nm"
                  accentHex={activeGrade.accentHex}
                />
              </div>

              {/* Clean Specification Rows */}
              <dl className="mt-8 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
                <div className="border-b border-[#f5cd78]/10 pb-4">
                  <dt className="text-xs text-[#bfa99a]">منشأ برداشت</dt>
                  <dd className="mt-1 text-sm font-medium text-[#f4ece2]">{activeGrade.origin}</dd>
                </div>
                <div className="border-b border-[#f5cd78]/10 pb-4">
                  <dt className="text-xs text-[#bfa99a]">طول رشته کلاله</dt>
                  <dd className="tabular-fa mt-1 text-sm font-medium text-[#f4ece2]">
                    {activeGrade.filamentLength}
                  </dd>
                </div>
                <div className="border-b border-[#f5cd78]/10 pb-4">
                  <dt className="text-xs text-[#bfa99a]">درصد رطوبت</dt>
                  <dd className="tabular-fa mt-1 text-sm font-medium text-[#f4ece2]">
                    {activeGrade.moisture}
                  </dd>
                </div>
                <div className="border-b border-[#f5cd78]/10 pb-4">
                  <dt className="text-xs text-[#bfa99a]">نت‌های بویایی</dt>
                  <dd className="mt-1 text-sm font-medium text-[#f4ece2]">
                    {activeGrade.aromaNotes}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#c4b09f]">{activeGrade.pricePerGramLabel}</span>
            <MagneticButton
              type="button"
              onClick={() => onRequestGradeSample(activeGrade.id)}
              className="btn-saffron-primary whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12090b]"
            >
              درخواست نمونه {activeGrade.name}
            </MagneticButton>
          </div>
        </div>

        {/* Left Column: Clip-Path Curtain Reveal Macro Bowl */}
        <div className="flex items-center lg:col-span-5">
          <div
            ref={photoMaskRef}
            className="clip-reveal-mask relative aspect-[3/4] w-full max-h-[680px] overflow-hidden bg-[#1a0d11]"
          >
            {!imgFailed ? (
              <img
                ref={photoRef}
                src={MEDIA_ASSETS.gradeBowl}
                alt="کلاله‌های زعفران سوپرنگین در کاسه سنگی سیاه در کنار انبر برنجی"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover will-change-transform"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#2a0f16] to-[#0c0708] p-8">
                <span className="font-editorial text-3xl text-[#f5cd78]">{activeGrade.name}</span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0708]/85 via-[#0c0708]/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs text-[#f5cd78]">کد آزمون آزمایشگاهی · ZKH-۴۴۰</p>
              <p className="font-editorial mt-1.5 text-2xl font-bold text-[#f4ece2]">
                {activeGrade.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
