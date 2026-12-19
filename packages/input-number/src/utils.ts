/** 将 -0 归一为 0，避免展示与比较异常 */
export function stripSignedZero(value: number): number {
  return Object.is(value, -0) ? 0 : value;
}

/** 提取数值小数位数（忽略科学计数法指数部分） */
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

/** 钳制精度，避免 `10 ** precision` 溢出 */
function clampPrecision(precision: number): number {
  if (!Number.isFinite(precision)) {
    return 0;
  }
  return Math.max(0, Math.min(Math.floor(precision), 15));
}

/** 高精度加减，缓解浮点误差 */
export function preciseAdd(a: number, b: number): number {
  const precision = clampPrecision(
    Math.max(getDecimalPlaces(a), getDecimalPlaces(b)),
  );
  const factor = 10 ** precision;
  return stripSignedZero(
    (Math.round(a * factor) + Math.round(b * factor)) / factor,
  );
}

/**
 * 按精度四舍五入。
 * 拆分尾数与指数，避免 `1e-7` → `"1e-7e2"` 一类科学计数法拼接失败。
 */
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

export interface NormalizeNumberOptions {
  min?: number;
  max?: number;
  step: number;
  stepStrictly?: boolean;
  precision?: number;
}

function snapToStep(
  value: number,
  step: number,
  base: number,
): number {
  const stepDec = getDecimalPlaces(step);
  const baseDec = getDecimalPlaces(base);
  const snapPrecision = Math.max(stepDec, baseDec);
  const steps = Math.round((value - base) / step);
  const delta = toFixedPrecision(steps * step, stepDec);
  return toFixedPrecision(preciseAdd(base, delta), snapPrecision);
}

function largestStepNotAbove(
  limit: number,
  step: number,
  base: number,
  clampStepsToZero: boolean,
): number {
  const stepDec = getDecimalPlaces(step);
  const baseDec = getDecimalPlaces(base);
  const snapPrecision = Math.max(stepDec, baseDec);
  let steps = Math.floor(((limit - base) / step) + Number.EPSILON);
  if (clampStepsToZero) {
    steps = Math.max(0, steps);
  }
  const delta = toFixedPrecision(steps * step, stepDec);
  return toFixedPrecision(preciseAdd(base, delta), snapPrecision);
}

function smallestStepNotBelow(
  limit: number,
  step: number,
  base: number,
): number {
  const stepDec = getDecimalPlaces(step);
  const baseDec = getDecimalPlaces(base);
  const snapPrecision = Math.max(stepDec, baseDec);
  const steps = Math.ceil(((limit - base) / step) - Number.EPSILON);
  const delta = toFixedPrecision(steps * step, stepDec);
  return toFixedPrecision(preciseAdd(base, delta), snapPrecision);
}

/** 将数值钳制到边界，并按步长 / 精度规范化 */
export function normalizeNumber(
  value: number,
  options: NormalizeNumberOptions,
): number {
  const { min, max, step, stepStrictly = false, precision } = options;
  let next = value;

  if (stepStrictly && step > 0) {
    const base = min ?? 0;
    const clampStepsToZero = min !== undefined;
    next = snapToStep(next, step, base);

    if (max !== undefined && next > max) {
      next = largestStepNotAbove(max, step, base, clampStepsToZero);
    }
    if (min !== undefined && next < min) {
      next = smallestStepNotBelow(min, step, base);
    }
  } else {
    if (min !== undefined && next < min) {
      next = min;
    }
    if (max !== undefined && next > max) {
      next = max;
    }
  }

  const inferredPrecision = precision
    ?? Math.max(
      getDecimalPlaces(step),
      stepStrictly ? getDecimalPlaces(min ?? 0) : Math.min(getDecimalPlaces(next), 12),
    );

  if (inferredPrecision >= 0) {
    next = toFixedPrecision(next, inferredPrecision);
  }

  if (stepStrictly && step > 0) {
    const base = min ?? 0;
    const clampStepsToZero = min !== undefined;
    if (max !== undefined && next > max) {
      next = largestStepNotAbove(max, step, base, clampStepsToZero);
    }
    if (min !== undefined && next < min) {
      next = smallestStepNotBelow(min, step, base);
    }
  } else {
    if (min !== undefined && next < min) {
      next = min;
    }
    if (max !== undefined && next > max) {
      next = max;
    }
  }

  return stripSignedZero(next);
}

/** 解析用户输入文本；空串返回 null，非法返回 undefined */
export function parseNumberInput(raw: string): number | null | undefined {
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '-' || trimmed === '+' || trimmed === '.' || trimmed === '-.' || trimmed === '+.') {
    return trimmed === '' ? null : undefined;
  }
  if (!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(trimmed)) {
    return undefined;
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return undefined;
  }
  return stripSignedZero(parsed);
}

/** 比较两个数字输入值是否相等（含 null / -0） */
export function isSameNumberValue(
  a: number | null,
  b: number | null,
): boolean {
  if (a === null || b === null) {
    return a === b;
  }
  return stripSignedZero(a) === stripSignedZero(b);
}

/** 将数值格式化为展示文本 */
export function formatNumberDisplay(
  value: number | null,
  precision?: number,
): string {
  if (value === null || !Number.isFinite(value)) {
    return '';
  }
  const normalized = stripSignedZero(value);
  if (precision !== undefined) {
    return normalized.toFixed(Math.max(0, precision));
  }
  return String(normalized);
}
