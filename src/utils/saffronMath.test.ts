import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toPersianDigits,
  computeArcDashOffset,
  isValidContact,
  validateSampleRequest,
  readStoredRequests,
  buildStoredRequest,
  clamp,
} from './saffronMath';

test('toPersianDigits converts Latin digits accurately', () => {
  assert.equal(toPersianDigits(274), '۲۷۴');
  assert.equal(toPersianDigits('ISO 3632'), 'ISO ۳۶۳۲');
});

test('clamp constrains values inside min and max bounds', () => {
  assert.equal(clamp(150, 0, 100), 100);
  assert.equal(clamp(-20, 0, 100), 0);
  assert.equal(clamp(42, 0, 100), 42);
});

test('computeArcDashOffset returns proportional remaining stroke length', () => {
  assert.equal(computeArcDashOffset(150, 300, 200), 100);
  assert.equal(computeArcDashOffset(300, 300, 200), 0);
  assert.equal(computeArcDashOffset(0, 300, 200), 200);
  assert.equal(computeArcDashOffset(400, 300, 200), 0);
});

test('isValidContact accepts valid Iranian phone numbers (Persian/Latin) and emails', () => {
  assert.equal(isValidContact('09123456789'), true);
  assert.equal(isValidContact('۰۹۱۲۳۴۵۶۷۸۹'), true);
  assert.equal(isValidContact('+98 912 345 6789'), true);
  assert.equal(isValidContact('sara@example.com'), true);
  assert.equal(isValidContact('12345'), false);
  assert.equal(isValidContact('not-an-email'), false);
  assert.equal(isValidContact(''), false);
});

test('validateSampleRequest catches empty fields and accepts complete valid payloads', () => {
  const invalid = validateSampleRequest({
    fullName: 'س',
    contact: 'wrong',
    gradeId: 'super-negin',
    packageSize: '4.6g',
    note: '',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.contact);

  const valid = validateSampleRequest({
    fullName: 'سارا محمدی',
    contact: '۰۹۱۲۳۴۵۶۷۸۹',
    gradeId: 'super-negin',
    packageSize: '4.6g',
    note: 'برای هدیه سازمانی',
  });
  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('readStoredRequests handles invalid JSON safely and preserves valid requests', () => {
  assert.deepEqual(readStoredRequests(null), []);
  assert.deepEqual(readStoredRequests('{broken json'), []);

  const entry = buildStoredRequest(
    {
      fullName: 'رضا کریمی',
      contact: 'reza@domain.ir',
      gradeId: 'negin',
      packageSize: '1g',
      note: '  تست کیفیت  ',
    },
    '2026-12-20T10:00:00.000Z',
    1
  );
  const restored = readStoredRequests(JSON.stringify([entry]));
  assert.equal(restored.length, 1);
  assert.equal(restored[0].fullName, 'رضا کریمی');
  assert.equal(restored[0].note, 'تست کیفیت');
});
