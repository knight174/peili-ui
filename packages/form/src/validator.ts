import type {
  FormPropPath,
  FormRule,
  FormValidateErrorItem,
  FormValidateTrigger,
} from './props';

const UNSAFE_PATH_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getPathSegments(prop?: FormPropPath): string[] {
  if (prop === undefined || prop === null) {
    return [];
  }
  const raw = Array.isArray(prop)
    ? prop.map((seg) => String(seg))
    : String(prop).split('.');
  return raw.filter((seg) => seg.length > 0 && !UNSAFE_PATH_KEYS.has(seg));
}

export function normalizePropPath(prop?: FormPropPath): string {
  return getPathSegments(prop).join('.');
}

export function getPathValue(
  model: Record<string, any> | undefined,
  prop?: FormPropPath,
): unknown {
  if (!model) {
    return undefined;
  }
  const segments = getPathSegments(prop);
  if (segments.length === 0) {
    return undefined;
  }
  let cursor: any = model;
  for (let i = 0; i < segments.length; i++) {
    if (cursor === null || cursor === undefined || typeof cursor !== 'object') {
      return undefined;
    }
    cursor = cursor[segments[i]];
  }
  return cursor;
}

export function setPathValue(
  model: Record<string, any> | undefined,
  prop: FormPropPath | undefined,
  value: unknown,
): void {
  if (!model) {
    return;
  }
  const segments = getPathSegments(prop);
  if (segments.length === 0) {
    return;
  }
  let cursor: any = model;
  for (let i = 0; i < segments.length - 1; i++) {
    const key = segments[i];
    if (cursor[key] === null || cursor[key] === undefined || typeof cursor[key] !== 'object') {
      cursor[key] = {};
    }
    cursor = cursor[key];
  }
  cursor[segments[segments.length - 1]] = value;
}

export function cloneFieldValue<T>(value: T): T {
  if (value === null || value === undefined || typeof value !== 'object') {
    return value;
  }
  if (value instanceof Date) {
    return new Date(value.getTime()) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => cloneFieldValue(item)) as unknown as T;
  }
  const copy: Record<string, unknown> = {};
  Object.keys(value as Record<string, unknown>).forEach((key) => {
    copy[key] = cloneFieldValue((value as Record<string, unknown>)[key]);
  });
  return copy as T;
}

export function normalizeArray<T>(input?: T | T[]): T[] {
  if (input === undefined) {
    return [];
  }
  return Array.isArray(input) ? input : [input];
}

export function isValueEmpty(value: unknown, whitespace = false): boolean {
  if (value === undefined || value === null || value === '') {
    return true;
  }
  if (typeof value === 'number' && Number.isNaN(value)) {
    return true;
  }
  if (typeof value === 'boolean') {
    return !value;
  }
  if (typeof value === 'string') {
    return whitespace ? value.trim().length === 0 : value.length === 0;
  }
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  return false;
}

function isEmptyForOptionalFormat(value: unknown): boolean {
  if (value === undefined || value === null || value === '') {
    return true;
  }
  if (Array.isArray(value)) {
    return value.length === 0;
  }
  return false;
}

function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function parseNumericValue(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

export function ruleMatchesTrigger(
  rule: FormRule,
  trigger: FormValidateTrigger | undefined,
  defaultTriggers: FormValidateTrigger[],
): boolean {
  if (!trigger || trigger === 'submit') {
    return true;
  }
  const effectiveTriggers = rule.trigger !== undefined
    ? normalizeArray(rule.trigger)
    : defaultTriggers;
  return effectiveTriggers.includes(trigger);
}

export function ruleExplicitlyTriggersOn(
  rule: FormRule,
  trigger: FormValidateTrigger,
): boolean {
  if (rule.trigger === undefined) {
    return false;
  }
  return normalizeArray(rule.trigger).includes(trigger);
}

async function runSingleRule(
  rule: FormRule,
  value: unknown,
  model: Record<string, any>,
  label: string,
): Promise<string | null> {
  const fieldName = label || '该字段';

  if (rule.required && isValueEmpty(value, Boolean(rule.whitespace))) {
    return rule.message || `请输入${fieldName}`;
  }

  if (rule.validator) {
    try {
      const outcome = await rule.validator(rule, value, model);
      if (outcome === false) {
        return rule.message || `${fieldName}校验未通过`;
      }
      if (typeof outcome === 'string' && outcome.length > 0) {
        return outcome;
      }
      if (outcome instanceof Error) {
        return outcome.message || rule.message || `${fieldName}校验未通过`;
      }
    } catch (err) {
      if (err instanceof Error && err.message) {
        return err.message;
      }
      if (typeof err === 'string' && err.length > 0) {
        return err;
      }
      return rule.message || `${fieldName}校验未通过`;
    }
  }

  if (!rule.required && isEmptyForOptionalFormat(value)) {
    return null;
  }

  if (rule.type) {
    let typeOk = true;
    switch (rule.type) {
      case 'string':
        typeOk = typeof value === 'string';
        break;
      case 'number':
        typeOk = parseNumericValue(value) !== null;
        break;
      case 'boolean':
        typeOk = typeof value === 'boolean';
        break;
      case 'array':
        typeOk = Array.isArray(value);
        break;
      case 'email':
        typeOk = typeof value === 'string' && EMAIL_REGEXP.test(value.trim());
        break;
      case 'url':
        typeOk = typeof value === 'string' && isValidUrl(value);
        break;
      default:
        typeOk = true;
    }
    if (!typeOk) {
      return rule.message || `${fieldName}格式不正确`;
    }
  }

  const isNumericRule = rule.type === 'number' || typeof value === 'number';
  if (isNumericRule) {
    const num = parseNumericValue(value);
    if (num !== null) {
      if (rule.min !== undefined && num < rule.min) {
        return rule.message || `${fieldName}不能小于 ${rule.min}`;
      }
      if (rule.max !== undefined && num > rule.max) {
        return rule.message || `${fieldName}不能大于 ${rule.max}`;
      }
    }
  } else if (typeof value === 'string' || Array.isArray(value)) {
    const { length } = value;
    const unit = Array.isArray(value) ? '项' : '个字符';
    if (rule.len !== undefined && length !== rule.len) {
      return rule.message || `${fieldName}长度须为 ${rule.len} ${unit}`;
    }
    if (rule.min !== undefined && length < rule.min) {
      return rule.message || `${fieldName}不能少于 ${rule.min} ${unit}`;
    }
    if (rule.max !== undefined && length > rule.max) {
      return rule.message || `${fieldName}不能超过 ${rule.max} ${unit}`;
    }
  }

  if (rule.pattern) {
    const re = rule.pattern.global || rule.pattern.sticky
      ? new RegExp(rule.pattern.source, rule.pattern.flags.replace(/[gy]/g, ''))
      : rule.pattern;
    if (typeof value !== 'string' || !re.test(value)) {
      return rule.message || `${fieldName}格式不正确`;
    }
  }

  return null;
}

export interface RunRulesOutcome {
  errors: FormValidateErrorItem[];
  warnings: FormValidateErrorItem[];
}

export async function runFieldRules(
  rules: FormRule[],
  value: unknown,
  model: Record<string, any>,
  prop: string,
  label: string,
): Promise<RunRulesOutcome> {
  const errors: FormValidateErrorItem[] = [];
  const warnings: FormValidateErrorItem[] = [];

  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i];
    // eslint-disable-next-line no-await-in-loop
    const failedMessage = await runSingleRule(rule, value, model, label);
    if (failedMessage) {
      const entry: FormValidateErrorItem = {
        prop,
        message: failedMessage,
        rule,
      };
      if (rule.warningOnly) {
        warnings.push(entry);
      } else {
        errors.push(entry);
        // Stop on first hard error for this field to keep feedback concise and deterministic
        break;
      }
    }
  }

  return { errors, warnings };
}
