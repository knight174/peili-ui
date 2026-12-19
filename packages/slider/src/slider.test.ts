/* eslint-disable vue/one-component-per-file */
import { describe, expect, it, vi } from 'vitest';
import {
  computed,
  defineComponent,
  nextTick,
  provide,
  ref,
} from 'vue';
import { mount } from '@vue/test-utils';
import {
  FORM_ITEM_SHARED_CONTEXT_KEY,
  FORM_SHARED_CONTEXT_KEY,
  type FormItemSharedContext,
  type FormSharedContext,
} from '@peili-ui/shared';
import PlSlider from './slider.vue';
import type { SliderSize, SliderStatus, SliderVariant } from './props';
import {
  calcSliderPercent,
  clampNumber,
  normalizeSliderValue,
  snapToStep,
} from './utils';

function createFormItemMock(overrides: Partial<{
  size: FormItemSharedContext['size']['value'];
  disabled: boolean;
  readonly: boolean;
  status: FormItemSharedContext['status']['value'];
  required: boolean;
  inputId: string;
  describedbyId: string;
}> = {}) {
  const onFieldInput = vi.fn();
  const onFieldChange = vi.fn();
  const onFieldBlur = vi.fn();
  const ctx: FormItemSharedContext = {
    inputId: computed(() => overrides.inputId ?? 'form-item-input'),
    labelId: computed(() => 'form-item-label'),
    describedbyId: computed(() => overrides.describedbyId),
    status: computed(() => overrides.status),
    validateState: computed(() => ''),
    size: computed(() => overrides.size),
    disabled: computed(() => overrides.disabled),
    readonly: computed(() => overrides.readonly),
    required: computed(() => overrides.required ?? false),
    hasValidation: computed(() => true),
    claimInputId: vi.fn(),
    releaseInputId: vi.fn(),
    isPrimaryControl: () => true,
    markGroupControl: vi.fn(),
    unmarkGroupControl: vi.fn(),
    registerControl: vi.fn(),
    unregisterControl: vi.fn(),
    onFieldInput,
    onFieldChange,
    onFieldBlur,
  };
  return { ctx, onFieldInput, onFieldChange, onFieldBlur };
}

describe('slider utils', () => {
  it('clamps, snaps to step, and computes percent', () => {
    expect(clampNumber(150, 0, 100)).toBe(100);
    expect(clampNumber(-10, 0, 100)).toBe(0);
    expect(snapToStep(23, 0, 5)).toBe(25);
    expect(normalizeSliderValue(23, { min: 0, max: 100, step: 5 })).toBe(25);
    expect(normalizeSliderValue(200, { min: 0, max: 100, step: 1 })).toBe(100);
    expect(calcSliderPercent(25, 0, 100)).toBe(25);
    expect(calcSliderPercent(50, 50, 50)).toBe(0);
  });

  it('normalizes floating step precision and swapped min/max', () => {
    expect(normalizeSliderValue(0.3, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
    expect(normalizeSliderValue(0.1 + 0.2, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
    expect(normalizeSliderValue(40, { min: 100, max: 0, step: 1 })).toBe(40);
    expect(normalizeSliderValue(150, { min: 100, max: 0, step: 1 })).toBe(100);
  });
});

describe('PlSlider', () => {
  it('renders native range input with accessible semantics and CSS progress vars', () => {
    const wrapper = mount(PlSlider, {
      props: { modelValue: 40, min: 0, max: 100, 'aria-label': '音量' },
    });

    expect(wrapper.classes()).toContain('pl-slider');
    expect(wrapper.classes()).toContain('pl-slider--default');
    expect(wrapper.classes()).toContain('pl-slider--block');

    const input = wrapper.find('input.pl-slider__input');
    expect(input.exists()).toBe(true);
    expect(input.attributes('type')).toBe('range');
    expect(input.attributes('min')).toBe('0');
    expect(input.attributes('max')).toBe('100');
    expect(input.attributes('step')).toBe('1');
    expect(input.attributes('aria-label')).toBe('音量');
    expect(input.attributes('aria-valuenow')).toBe('40');
    expect(input.attributes('aria-orientation')).toBe('horizontal');
    expect((input.element as HTMLInputElement).value).toBe('40');
    expect(wrapper.attributes('style')).toContain('--pl-slider-percent-value: 40');
  });

  it('supports controlled v-model and avoids duplicate input on change after drag', async () => {
    const Host = defineComponent({
      components: { PlSlider },
      setup() {
        const value = ref(10);
        const inputs: number[] = [];
        const changes: Array<[number, number]> = [];
        return {
          value,
          inputs,
          changes,
          onInput: (val: number) => inputs.push(val),
          onChange: (val: number, oldVal: number) => changes.push([val, oldVal]),
        };
      },
      template:
        '<PlSlider v-model="value" aria-label="音量" @input="onInput" @change="onChange" />',
    });

    const wrapper = mount(Host);
    const input = wrapper.find('input.pl-slider__input');

    (input.element as HTMLInputElement).value = '35';
    await input.trigger('input');
    await nextTick();
    expect(wrapper.vm.value).toBe(35);
    expect(wrapper.vm.inputs).toEqual([35]);

    // 松手 change 与当前值相同：只发 change，不再发 input
    (input.element as HTMLInputElement).value = '35';
    await input.trigger('change');
    await nextTick();
    expect(wrapper.vm.inputs).toEqual([35]);
    expect(wrapper.vm.changes).toEqual([[35, 10]]);
  });

  it('keeps native value synced when parent refuses controlled update', async () => {
    const wrapper = mount(PlSlider, {
      props: { modelValue: 20, 'aria-label': '进度' },
    });
    const input = wrapper.find('input.pl-slider__input');

    (input.element as HTMLInputElement).value = '80';
    await input.trigger('input');
    await nextTick();

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([80]);
    expect((input.element as HTMLInputElement).value).toBe('20');
    expect(input.attributes('aria-valuenow')).toBe('20');
  });

  it('does not emit change when controlled parent rejects the committed value', async () => {
    const wrapper = mount(PlSlider, {
      props: { modelValue: 20, 'aria-label': '拒绝' },
    });
    const input = wrapper.find('input.pl-slider__input');

    (input.element as HTMLInputElement).value = '80';
    await input.trigger('input');
    await nextTick();
    (input.element as HTMLInputElement).value = '80';
    await input.trigger('change');
    await nextTick();

    expect(wrapper.emitted('change')).toBeUndefined();
    expect((input.element as HTMLInputElement).value).toBe('20');
  });

  it('supports uncontrolled mode with defaultValue', async () => {
    const wrapper = mount(PlSlider, {
      props: { defaultValue: 30, 'aria-label': '非受控' },
    });
    const input = wrapper.find('input.pl-slider__input');
    expect((input.element as HTMLInputElement).value).toBe('30');

    (input.element as HTMLInputElement).value = '45';
    await input.trigger('change');
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([45]);
    expect((input.element as HTMLInputElement).value).toBe('45');
  });

  it('renders variants, sizes, vertical, reverse, value and marks', () => {
    const variants: SliderVariant[] = [
      'default',
      'primary',
      'secondary',
      'success',
      'warning',
      'destructive',
      'info',
    ];
    variants.forEach((variant) => {
      const w = mount(PlSlider, {
        props: { variant, modelValue: 10, 'aria-label': variant },
      });
      expect(w.classes()).toContain(`pl-slider--${variant}`);
    });

    const sizes: SliderSize[] = ['xs', 'small', 'default', 'large'];
    sizes.forEach((size) => {
      const w = mount(PlSlider, {
        props: { size, modelValue: 10, 'aria-label': size },
      });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-slider--${size}`);
      }
    });

    const vertical = mount(PlSlider, {
      props: {
        modelValue: 60,
        vertical: true,
        reverse: true,
        height: 160,
        showValue: true,
        marks: { 0: '低', 50: '中', 100: '高' },
        'aria-label': '竖直',
      },
    });
    expect(vertical.classes()).toContain('pl-slider--vertical');
    expect(vertical.classes()).toContain('pl-slider--reverse');
    expect(vertical.classes()).toContain('pl-slider--has-marks');
    expect(vertical.attributes('style')).toContain('--pl-slider-vertical-size: 160px');
    expect(vertical.find('input').attributes('aria-orientation')).toBe('vertical');
    expect(vertical.find('.pl-slider__value').text()).toContain('60');
    expect(vertical.findAll('.pl-slider__mark')).toHaveLength(3);
    expect(vertical.find('.pl-slider__mark-label').text()).toBe('低');
  });

  it('applies horizontal reverse class without collapsing marks', () => {
    const wrapper = mount(PlSlider, {
      props: {
        modelValue: 30,
        reverse: true,
        marks: { 0: 'L', 100: 'R' },
        'aria-label': '反转',
      },
    });
    expect(wrapper.classes()).toContain('pl-slider--reverse');
    expect(wrapper.classes()).not.toContain('pl-slider--vertical');
    expect(wrapper.findAll('.pl-slider__mark')).toHaveLength(2);
  });

  it('applies status class and aria-invalid for error', () => {
    const statuses: SliderStatus[] = ['default', 'error', 'warning', 'success'];
    statuses.forEach((status) => {
      const w = mount(PlSlider, {
        props: { status, modelValue: 1, 'aria-label': status },
      });
      if (status === 'default') {
        expect(w.classes().some((c) => c.startsWith('pl-slider--status-'))).toBe(false);
      } else {
        expect(w.classes()).toContain(`pl-slider--status-${status}`);
      }
      if (status === 'error') {
        expect(w.find('input').attributes('aria-invalid')).toBe('true');
      }
    });
  });

  it('blocks interaction when disabled, readonly or loading', async () => {
    const disabled = mount(PlSlider, {
      props: { modelValue: 10, disabled: true, 'aria-label': '禁用' },
    });
    expect(disabled.classes()).toContain('pl-slider--disabled');
    expect(disabled.find('input').attributes('disabled')).toBeDefined();
    expect(disabled.find('input').attributes('aria-disabled')).toBe('true');

    const readonly = mount(PlSlider, {
      props: { modelValue: 10, readonly: true, 'aria-label': '只读' },
    });
    expect(readonly.classes()).toContain('pl-slider--readonly');
    expect(readonly.find('input').attributes('aria-readonly')).toBe('true');

    const readonlyInput = readonly.find('input');
    (readonlyInput.element as HTMLInputElement).value = '40';
    await readonlyInput.trigger('input');
    await nextTick();
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    expect((readonlyInput.element as HTMLInputElement).value).toBe('10');

    const loading = mount(PlSlider, {
      props: { modelValue: 10, loading: true, 'aria-label': '加载' },
    });
    expect(loading.classes()).toContain('pl-slider--loading');
    expect(loading.find('input').attributes('aria-busy')).toBe('true');
    expect(loading.find('input').attributes('disabled')).toBeUndefined();
    expect(loading.find('.pl-slider__loading').exists()).toBe(true);

    await loading.find('input').trigger('keydown', { key: 'ArrowRight' });
    expect(loading.emitted('update:modelValue')).toBeUndefined();
  });

  it('associates label via for/id and supports multi-instance unique ids', () => {
    const first = mount(PlSlider, {
      props: { modelValue: 1 },
      slots: { default: '音量' },
    });
    const second = mount(PlSlider, {
      props: { modelValue: 2 },
      slots: { label: '亮度' },
    });

    const firstLabel = first.find('label.pl-slider__label');
    const secondLabel = second.find('label.pl-slider__label');
    const firstInputId = first.find('input').attributes('id');
    const secondInputId = second.find('input').attributes('id');

    expect(firstLabel.attributes('for')).toBe(firstInputId);
    expect(secondLabel.attributes('for')).toBe(secondInputId);
    expect(firstInputId).not.toBe(secondInputId);
    expect(firstLabel.attributes('id')).not.toBe(secondLabel.attributes('id'));
    expect(first.find('input').attributes('aria-labelledby')).toBe(firstLabel.attributes('id'));
    expect(firstLabel.text()).toBe('音量');
    expect(secondLabel.text()).toBe('亮度');
  });

  it('formats value text and syncs aria-valuetext', () => {
    const wrapper = mount(PlSlider, {
      props: {
        modelValue: 0.42,
        min: 0,
        max: 1,
        step: 0.01,
        showValue: true,
        format: (val: number) => `${Math.round(val * 100)}%`,
        'aria-label': '占比',
      },
    });
    expect(wrapper.find('.pl-slider__value').text()).toBe('42%');
    expect(wrapper.find('input').attributes('aria-valuetext')).toBe('42%');
  });

  it('exposes focus/blur/el/inputEl helpers', async () => {
    const wrapper = mount(PlSlider, {
      props: { modelValue: 5, 'aria-label': '暴露' },
      attachTo: document.body,
    });
    const exposed = wrapper.vm as unknown as {
      focus: () => void;
      blur: () => void;
      el: () => HTMLElement | undefined;
      inputEl: () => HTMLInputElement | undefined;
    };

    expect(exposed.el()?.classList.contains('pl-slider')).toBe(true);
    expect(exposed.inputEl()?.type).toBe('range');

    exposed.focus();
    await nextTick();
    expect(document.activeElement).toBe(exposed.inputEl());

    exposed.blur();
    await nextTick();
    expect(document.activeElement).not.toBe(exposed.inputEl());
    wrapper.unmount();
  });

  it('supports prefix/suffix slots and syncs color to fill and thumb', () => {
    const wrapper = mount(PlSlider, {
      props: {
        modelValue: 20,
        color: 'rgb(var(--pl-success))',
        trackColor: 'rgb(var(--pl-muted))',
        'aria-label': '着色',
      },
      slots: {
        prefix: () => '低',
        suffix: () => '高',
      },
    });
    expect(wrapper.find('.pl-slider__prefix').text()).toBe('低');
    expect(wrapper.find('.pl-slider__suffix').text()).toBe('高');
    expect(wrapper.attributes('style')).toContain('--pl-slider-fill-color: rgb(var(--pl-success))');
    expect(wrapper.attributes('style')).toContain('--pl-slider-thumb-color: rgb(var(--pl-success))');
    expect(wrapper.attributes('style')).toContain('--pl-slider-track-color: rgb(var(--pl-muted))');
  });

  it('swaps native min/max when props are inverted', () => {
    const wrapper = mount(PlSlider, {
      props: { modelValue: 40, min: 100, max: 0, 'aria-label': '倒置' },
    });
    const input = wrapper.find('input');
    expect(input.attributes('min')).toBe('0');
    expect(input.attributes('max')).toBe('100');
    expect(input.attributes('aria-valuemin')).toBe('0');
    expect(input.attributes('aria-valuemax')).toBe('100');
    expect((input.element as HTMLInputElement).value).toBe('40');
  });

  it('filters out-of-range marks and keeps original keys', () => {
    const wrapper = mount(PlSlider, {
      props: {
        modelValue: 50,
        min: 0,
        max: 100,
        marks: {
          [-10]: '过低',
          0: '低',
          50: '中',
          100: '高',
          120: '过高',
          '50.0': '重复中',
        },
        'aria-label': '刻度',
      },
    });
    expect(wrapper.classes()).toContain('pl-slider--has-marks');
    const labels = wrapper.findAll('.pl-slider__mark-label').map((n) => n.text());
    expect(labels).toEqual(['低', '中', '重复中', '高']);
  });

  it('reclamps value when min/max/step change without emitting input', async () => {
    const Host = defineComponent({
      components: { PlSlider },
      setup() {
        const value = ref(95);
        const min = ref(0);
        const max = ref(100);
        const step = ref(1);
        const inputs: number[] = [];
        const changes: number[] = [];
        return {
          value,
          min,
          max,
          step,
          inputs,
          changes,
          onInput: (val: number) => inputs.push(val),
          onChange: (val: number) => changes.push(val),
        };
      },
      template:
        '<PlSlider v-model="value" :min="min" :max="max" :step="step" aria-label="边界" @input="onInput" @change="onChange" />',
    });

    const wrapper = mount(Host);
    wrapper.vm.max = 50;
    await nextTick();
    expect(wrapper.vm.value).toBe(50);
    expect(wrapper.vm.inputs).toEqual([]);
    expect(wrapper.vm.changes).toEqual([]);
    expect(wrapper.find('input').attributes('max')).toBe('50');

    wrapper.vm.step = 10;
    await nextTick();
    // 50 已对齐 step=10，值不变且不发 input
    expect(wrapper.vm.value).toBe(50);
    expect(wrapper.vm.inputs).toEqual([]);
  });

  it('inherits form item size/disabled/readonly/status/id/describedby/required', async () => {
    const { ctx, onFieldInput, onFieldChange, onFieldBlur } = createFormItemMock({
      size: 'large',
      disabled: true,
      status: 'error',
      required: true,
      inputId: 'slider-in-form',
      describedbyId: 'slider-help',
    });
    const formCtx: FormSharedContext = {
      size: computed(() => 'small'),
      disabled: computed(() => false),
      readonly: computed(() => true),
    };

    const Host = defineComponent({
      components: { PlSlider },
      setup() {
        provide(FORM_SHARED_CONTEXT_KEY, formCtx);
        provide(FORM_ITEM_SHARED_CONTEXT_KEY, ctx);
        const value = ref(12);
        return { value };
      },
      template: '<PlSlider v-model="value" />',
    });

    const wrapper = mount(Host);
    const root = wrapper.find('.pl-slider');
    const input = wrapper.find('input');

    expect(root.classes()).toContain('pl-slider--large');
    expect(root.classes()).toContain('pl-slider--disabled');
    expect(root.classes()).toContain('pl-slider--status-error');
    expect(input.attributes('id')).toBe('slider-in-form');
    expect(input.attributes('aria-describedby')).toBe('slider-help');
    expect(input.attributes('aria-required')).toBe('true');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(input.attributes('disabled')).toBeDefined();

    // disabled 时不触发字段输入/变更回调（原生 disabled 也无法聚焦）
    (input.element as HTMLInputElement).value = '20';
    await input.trigger('input');
    await input.trigger('change');
    await nextTick();
    expect(onFieldInput).not.toHaveBeenCalled();
    expect(onFieldChange).not.toHaveBeenCalled();
    expect(onFieldBlur).not.toHaveBeenCalled();
  });

  it('notifies form field callbacks on interactive input/change/blur', async () => {
    const { ctx, onFieldInput, onFieldChange, onFieldBlur } = createFormItemMock({
      inputId: 'slider-active',
    });

    const Host = defineComponent({
      components: { PlSlider },
      setup() {
        provide(FORM_ITEM_SHARED_CONTEXT_KEY, ctx);
        const value = ref(5);
        return { value };
      },
      template: '<PlSlider v-model="value" />',
    });

    const wrapper = mount(Host);
    const input = wrapper.find('input');

    (input.element as HTMLInputElement).value = '15';
    await input.trigger('input');
    await nextTick();
    expect(onFieldInput).toHaveBeenCalledTimes(1);

    (input.element as HTMLInputElement).value = '15';
    await input.trigger('change');
    await nextTick();
    expect(onFieldChange).toHaveBeenCalledTimes(1);
    expect(onFieldInput).toHaveBeenCalledTimes(1);

    await input.trigger('blur');
    expect(onFieldBlur).toHaveBeenCalledTimes(1);
  });
});
