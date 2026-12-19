/** 将 -0 归一为 0 */
export function stripSignedZero(value: number): number {
  return Object.is(value, -0) ? 0 : value;
}

/** 提取数值小数位数 */
export function getDecimalPlaces(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const normalized = String(stripSignedZero(value));
  if (!normalized.includes('.') && !/[eE]/.test(normalized)) {
    return 0;
  }
  const expMatch = normalized.match(/[eE]([+-]?\d+)$/);
  const exp = expMatch ? Number(expMatch[1]) : 0;
  const mantissa = expMatch ? normalized.slice(0, expMatch.index) : normalized;
  const dotIndex = mantissa.indexOf('.');
  const fractionLength = dotIndex === -1 ? 0 : mantissa.length - dotIndex - 1;
  return Math.max(0, fractionLength - exp);
}

function clampPrecision(precision: number): number {
  if (!Number.isFinite(precision)) {
    return 0;
  }
  return Math.max(0, Math.min(Math.floor(precision), 15));
}

/** 按精度四舍五入，避免科学计数法拼接失败 */
export function toFixedPrecision(value: number, precision: number): number {
  if (!Number.isFinite(value)) {
    return value;
  }
  const p = clampPrecision(precision);
  const [mantissa, exp = '0'] = `${value}e`.split('e');
  const shifted = Math.round(Number(`${mantissa}e${Number(exp) + p}`));
  if (!Number.isFinite(shifted)) {
    return stripSignedZero(value);
  }
  const [roundedMantissa, roundedExp = '0'] = `${shifted}e`.split('e');
  const rounded = Number(`${roundedMantissa}e${Number(roundedExp) - p}`);
  if (!Number.isFinite(rounded)) {
    return stripSignedZero(value);
  }
  return stripSignedZero(rounded);
}

/** 将值钳制到 [min, max] */
export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return stripSignedZero(Math.min(hi, Math.max(lo, value)));
}

/** 按 step 对齐到相对 min 的最近刻度 */
export function snapToStep(value: number, min: number, step: number): number {
  if (!Number.isFinite(step) || step <= 0) {
    return stripSignedZero(value);
  }
  const precision = Math.max(getDecimalPlaces(min), getDecimalPlaces(step));
  const steps = Math.round((value - min) / step);
  return toFixedPrecision(min + steps * step, precision);
}

export interface NormalizeSliderValueOptions {
  min: number;
  max: number;
  step: number;
}

/** 规范化滑块值：对齐 step 并钳制到范围 */
export function normalizeSliderValue(
  value: number,
  options: NormalizeSliderValueOptions,
): number {
  const { min, max, step } = options;
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const snapped = snapToStep(value, lo, step);
  return clampNumber(snapped, lo, hi);
}

/** 计算进度百分比（0–100） */
export function calcSliderPercent(
  value: number,
  min: number,
  max: number,
): number {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  if (hi === lo) {
    return 0;
  }
  return clampNumber(((value - lo) / (hi - lo)) * 100, 0, 100);
}
