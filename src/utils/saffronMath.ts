export interface SampleRequestPayload {
  fullName: string;
  contact: string;
  gradeId: 'super-negin' | 'negin' | 'sargol';
  packageSize: '1g' | '4.6g' | '10g';
  note: string;
}

export interface StoredSampleRequest extends SampleRequestPayload {
  id: string;
  createdAt: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof SampleRequestPayload, string>>;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculates SVG stroke-dashoffset for a circular or semicircular arc gauge.
 */
export function computeArcDashOffset(
  value: number,
  maxValue: number,
  circumference: number
): number {
  if (maxValue <= 0 || circumference <= 0) return circumference;
  const ratio = clamp(value / maxValue, 0, 1);
  return Math.round((1 - ratio) * circumference * 100) / 100;
}

/**
 * Normalizes Persian/Arabic numerals in user phone inputs to ASCII digits.
 */
export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export function isValidContact(raw: string): boolean {
  const value = normalizeDigits(raw.trim());
  if (!value) return false;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phonePattern = /^(\+98|0098|0)?9\d{9}$/;
  const cleanPhone = value.replace(/[\s\-()]/g, '');
  return emailPattern.test(value) || phonePattern.test(cleanPhone);
}

export function validateSampleRequest(payload: SampleRequestPayload): ValidationResult {
  const errors: Partial<Record<keyof SampleRequestPayload, string>> = {};
  const trimmedName = payload.fullName.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'لطفاً نام و نام خانوادگی خود را کامل وارد کنید.';
  }

  if (!isValidContact(payload.contact)) {
    errors.contact = 'شماره موبایل معتبر (مانند ۰۹۱۲۳۴۵۶۷۸۹) یا نشانی ایمیل وارد کنید.';
  }

  if (!['super-negin', 'negin', 'sargol'].includes(payload.gradeId)) {
    errors.gradeId = 'نوع زعفران انتخاب‌شده معتبر نیست.';
  }

  if (!['1g', '4.6g', '10g'].includes(payload.packageSize)) {
    errors.packageSize = 'وزن بسته‌بندی انتخاب‌شده معتبر نیست.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export const STORAGE_KEY = 'zarkhiz_sample_requests_v1';

export function readStoredRequests(rawJson: string | null): StoredSampleRequest[] {
  if (!rawJson) return [];
  try {
    const parsed = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredSampleRequest =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.fullName === 'string' &&
        typeof item.contact === 'string'
    );
  } catch {
    return [];
  }
}

export function buildStoredRequest(
  payload: SampleRequestPayload,
  nowIso: string,
  sequence: number
): StoredSampleRequest {
  return {
    ...payload,
    fullName: payload.fullName.trim(),
    contact: payload.contact.trim(),
    note: payload.note.trim(),
    id: `req-${sequence}-${nowIso.slice(0, 10)}`,
    createdAt: nowIso,
  };
}
