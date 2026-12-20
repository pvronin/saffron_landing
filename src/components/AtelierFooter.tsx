import { toPersianDigits } from '../utils/saffronMath';
import { MagneticButton } from './MagneticButton';

interface AtelierFooterProps {
  savedRequestsCount: number;
  onOpenRequestModal: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function AtelierFooter({
  savedRequestsCount,
  onOpenRequestModal,
  onNavigateSection,
}: AtelierFooterProps) {
  return (
    <footer
      id="atelier-footer"
      className="border-t border-[#f5cd78]/14 bg-[#0a0506] pt-20 pb-12"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Closing Invitation Block */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#f5cd78]/12 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#f5cd78]">برداشت مستقیم از مزارع قائنات</p>
            <h2
              className="font-editorial mt-3 font-bold text-[#f4ece2]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.3rem)', textWrap: 'balance' }}
            >
              عطر اصیل خراسان را پیش از خرید عمده یا هدیه، تجربه کنید
            </h2>
          </div>

          <MagneticButton
            type="button"
            onClick={onOpenRequestModal}
            className="btn-saffron-primary whitespace-nowrap shrink-0 rounded-full px-8 py-3.5 text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0506]"
          >
            درخواست نمونه آزمایشی
          </MagneticButton>
        </div>

        {/* Quiet Metadata & Links Row */}
        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('hero');
              }}
              className="font-editorial text-2xl font-bold text-[#f5cd78]"
            >
              زَرخیز
            </a>
            <p className="mt-2 text-xs text-[#bfa99a]">
              خراسان جنوبی، شهرستان قائنات · کارگاه فرآوری و بسته‌بندی دستی زعفران
            </p>
          </div>

          <nav aria-label="پیوندهای پایین صفحه" className="flex flex-wrap items-center gap-6 text-xs text-[#d4c2b3]">
            <a
              href="#harvest-story"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('harvest-story');
              }}
              className="hover:text-[#f5cd78] transition-colors whitespace-nowrap"
            >
              داستان برداشت
            </a>
            <a
              href="#grade-lab"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('grade-lab');
              }}
              className="hover:text-[#f5cd78] transition-colors whitespace-nowrap"
            >
              عیارسنجی ایزو ۳۶۳۲
            </a>
            <a
              href="#infusion-ritual"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('infusion-ritual');
              }}
              className="hover:text-[#f5cd78] transition-colors whitespace-nowrap"
            >
              آیین دم‌آوری
            </a>
            {savedRequestsCount > 0 && (
              <button
                type="button"
                onClick={onOpenRequestModal}
                className="tabular-fa text-[#f5cd78] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {toPersianDigits(savedRequestsCount)} درخواست ثبت‌شده
              </button>
            )}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#f5cd78]/10 pt-6 text-xs text-[#9c8879] sm:flex-row">
          <p className="tabular-fa">© ۱۴۰۵ خانه زعفران زَرخیز. تمامی حقوق محفوظ است.</p>
          <p>تحویل با گواهی اصالت و بسته‌بندی شیشه‌ای ضدنور</p>
        </div>
      </div>
    </footer>
  );
}
