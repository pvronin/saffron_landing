import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, X } from 'lucide-react';
import { SAFFRON_GRADES, type SaffronGrade } from '../data/saffron';
import {
  toPersianDigits,
  validateSampleRequest,
  type SampleRequestPayload,
  type StoredSampleRequest,
} from '../utils/saffronMath';

interface SampleRequestModalProps {
  isOpen: boolean;
  initialGradeId: SaffronGrade['id'];
  existingRequests: StoredSampleRequest[];
  onClose: () => void;
  onSubmitRequest: (payload: SampleRequestPayload) => void;
}

const PACKAGE_OPTIONS: Array<{ id: SampleRequestPayload['packageSize']; label: string }> = [
  { id: '1g', label: '۱ گرم (تست عطر)' },
  { id: '4.6g', label: '۱ مثقال (۴.۶ گرم)' },
  { id: '10g', label: '۱۰ گرم (جعبه هدیه)' },
];

export function SampleRequestModal({
  isOpen,
  initialGradeId,
  existingRequests,
  onClose,
  onSubmitRequest,
}: SampleRequestModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [gradeId, setGradeId] = useState<SaffronGrade['id']>(initialGradeId);
  const [packageSize, setPackageSize] = useState<SampleRequestPayload['packageSize']>('4.6g');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof SampleRequestPayload, string>>>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  useEffect(() => {
    setGradeId(initialGradeId);
  }, [initialGradeId, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSubmittedName(null);
      setErrors({});
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    if (panelRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        panelRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.34, ease: 'power3.out' }
      );
    }

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: SampleRequestPayload = {
      fullName,
      contact,
      gradeId,
      packageSize,
      note,
    };
    const result = validateSampleRequest(payload);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    onSubmitRequest(payload);
    setSubmittedName(fullName.trim());
    setFullName('');
    setContact('');
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060304]/80 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sample-modal-title"
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto hairline-border bg-[#140a0d] p-6 sm:p-9"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#f5cd78]/14 pb-5">
          <div>
            <p className="text-xs font-medium text-[#f5cd78]">ارتباط مستقیم با قائنات</p>
            <h2
              id="sample-modal-title"
              className="font-editorial mt-1.5 text-2xl font-bold text-[#f4ece2] sm:text-3xl"
            >
              درخواست نمونه زعفران
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره درخواست نمونه"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f5cd78]/20 text-[#d4c2b3] transition-colors hover:border-[#f5cd78] hover:text-[#f4ece2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submittedName ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e8aa3d]/18 text-[#f5cd78]">
              <Check className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-editorial mt-5 text-2xl font-bold text-[#f4ece2]">
              درخواست شما با موفقیت ثبت شد
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#d4c2b3]">
              سپاس {submittedName} عزیز. مشخصات سفارش نمونه شما ذخیره شد و کارشناس فروش زَرخیز همراه با برگه آزمون ایزو ۳۶۳۲ با شما تماس خواهد گرفت.
            </p>
            <p className="tabular-fa mt-4 text-xs text-[#f5cd78]">
              تعداد درخواست‌های ثبت‌شده شما: {toPersianDigits(existingRequests.length)}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-saffron-primary mt-8 rounded-full px-7 py-2.5 text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78]"
            >
              بازگشت به صفحه اصلی
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="req-fullname" className="block text-xs font-medium text-[#d4c2b3]">
                نام و نام خانوادگی
              </label>
              <input
                id="req-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثلاً سارا محمدی"
                className="mt-2 w-full border border-[#f5cd78]/20 bg-[#0c0708] px-4 py-3 text-sm text-[#f4ece2] placeholder:text-[#7c6a5e] focus:border-[#e8aa3d] focus:outline-none"
              />
              {errors.fullName && (
                <p role="alert" className="mt-1.5 text-xs text-[#f28b82]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="req-contact" className="block text-xs font-medium text-[#d4c2b3]">
                شماره موبایل یا ایمیل
              </label>
              <input
                id="req-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹ یا name@example.com"
                className="mt-2 w-full border border-[#f5cd78]/20 bg-[#0c0708] px-4 py-3 text-sm text-[#f4ece2] placeholder:text-[#7c6a5e] focus:border-[#e8aa3d] focus:outline-none"
              />
              {errors.contact && (
                <p role="alert" className="mt-1.5 text-xs text-[#f28b82]">
                  {errors.contact}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="req-grade" className="block text-xs font-medium text-[#d4c2b3]">
                  نوع زعفران
                </label>
                <select
                  id="req-grade"
                  value={gradeId}
                  onChange={(e) => setGradeId(e.target.value as SaffronGrade['id'])}
                  className="mt-2 w-full border border-[#f5cd78]/20 bg-[#0c0708] px-4 py-3 text-sm text-[#f4ece2] focus:border-[#e8aa3d] focus:outline-none"
                >
                  {SAFFRON_GRADES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="req-size" className="block text-xs font-medium text-[#d4c2b3]">
                  وزن بسته نمونه
                </label>
                <select
                  id="req-size"
                  value={packageSize}
                  onChange={(e) =>
                    setPackageSize(e.target.value as SampleRequestPayload['packageSize'])
                  }
                  className="mt-2 w-full border border-[#f5cd78]/20 bg-[#0c0708] px-4 py-3 text-sm text-[#f4ece2] focus:border-[#e8aa3d] focus:outline-none"
                >
                  {PACKAGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="req-note" className="block text-xs font-medium text-[#d4c2b3]">
                توضیحات اختیاری
              </label>
              <textarea
                id="req-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="مصرف خانگی، هدیه سازمانی یا نیاز به صادرات..."
                className="mt-2 w-full resize-none border border-[#f5cd78]/20 bg-[#0c0708] px-4 py-3 text-sm text-[#f4ece2] placeholder:text-[#7c6a5e] focus:border-[#e8aa3d] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5cd78]/12 pt-5">
              <span className="tabular-fa text-xs text-[#bfa99a]">
                {existingRequests.length > 0
                  ? `${toPersianDigits(existingRequests.length)} درخواست قبلی ذخیره شده است`
                  : 'بدون نیاز به پرداخت آنلاین'}
              </span>
              <button
                type="submit"
                className="btn-saffron-primary rounded-full px-7 py-3 text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5cd78]"
              >
                ثبت درخواست نمونه
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
