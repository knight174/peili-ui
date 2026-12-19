import { nextTick, ref } from 'vue';
import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import PlInputNumber from './input-number.vue';
import type { InputNumberSize, InputNumberStatus, InputNumberVariant } from './props';
import {
  formatNumberDisplay,
  normalizeNumber,
  parseNumberInput,
  preciseAdd,
  toFixedPrecision,
} from './utils';

describe('input-number utils', () => {
  it('adds with floating-point safety', () => {
    expect(preciseAdd(0.1, 0.2)).toBe(0.3);
    expect(preciseAdd(1.05, 0.01)).toBe(1.06);
  });

  it('rounds with string-exponent precision to avoid dirty tails', () => {
    expect(toFixedPrecision(1.005, 2)).toBe(1.01);
    expect(toFixedPrecision(-0.001, 1)).toBe(0);
    expect(Object.is(toFixedPrecision(-0.001, 1), -0)).toBe(false);
    expect(toFixedPrecision(1e-7, 2)).toBe(0);
  });

  it('parses user input and rejects incomplete tokens', () => {
    expect(parseNumberInput('')).toBeNull();
    expect(parseNumberInput(' 12.5 ')).toBe(12.5);
    expect(parseNumberInput('-0')).toBe(0);
    expect(parseNumberInput('-')).toBeUndefined();
    expect(parseNumberInput('12abc')).toBeUndefined();
  });

  it('normalizes with min/max/stepStrictly/precision', () => {
    expect(normalizeNumber(12.345, { step: 1, precision: 2 })).toBe(12.35);
    expect(normalizeNumber(8, { min: 0, max: 10, step: 3, stepStrictly: true })).toBe(9);
    expect(normalizeNumber(-2, { min: 0, max: 10, step: 1 })).toBe(0);
    expect(normalizeNumber(0.3, { min: 0, step: 0.1, stepStrictly: true })).toBe(0.3);
    expect(normalizeNumber(11, { min: 0, max: 10, step: 3, stepStrictly: true })).toBe(9);
    expect(normalizeNumber(0, { max: -5, step: 3, stepStrictly: true })).toBe(-6);
  });

  it('formats display text with optional precision and strips -0', () => {
    expect(formatNumberDisplay(null)).toBe('');
    expect(formatNumberDisplay(1.2, 2)).toBe('1.20');
    expect(formatNumberDisplay(-0, 2)).toBe('0.00');
  });
});

describe('PlInputNumber', () => {
  it('renders spinbutton defaults', () => {
    const wrapper = mount(PlInputNumber, {
      props: { placeholder: '请输入数量' },
    });

    expect(wrapper.classes()).toContain('pl-input-number');
    expect(wrapper.classes()).toContain('pl-input-number--outline');
    expect(wrapper.classes()).toContain('pl-input-number--block');
    expect(wrapper.classes()).toContain('pl-input-number--with-controls');
    expect(wrapper.classes()).toContain('pl-input-number--controls-right');
    expect(wrapper.classes()).toContain('pl-input-number--align-left');

    const input = wrapper.find('input.pl-input-number__inner');
    expect(input.exists()).toBe(true);
    expect(input.attributes('type')).toBe('text');
    expect(input.attributes('inputmode')).toBe('decimal');
    expect(input.attributes('role')).toBe('spinbutton');
    expect(input.attributes('placeholder')).toBe('请输入数量');
    expect(input.attributes('aria-busy')).toBeUndefined();
    expect(input.attributes('aria-valuetext')).toBeUndefined();
  });

  it.each<InputNumberVariant>(['outline', 'filled', 'ghost'])(
    'applies variant class for %s',
    (variant) => {
      const wrapper = mount(PlInputNumber, { props: { variant } });
      expect(wrapper.classes()).toContain(`pl-input-number--${variant}`);
    },
  );

  it.each<Exclude<InputNumberSize, 'default'>>(['xs', 'small', 'large'])(
    'applies size class for %s',
    (size) => {
      const wrapper = mount(PlInputNumber, { props: { size } });
      expect(wrapper.classes()).toContain(`pl-input-number--${size}`);
    },
  );

  it.each<Exclude<InputNumberStatus, 'default'>>(['error', 'warning', 'success'])(
    'applies status class for %s',
    (status) => {
      const wrapper = mount(PlInputNumber, { props: { status } });
      expect(wrapper.classes()).toContain(`pl-input-number--${status}`);
      const input = wrapper.find('input');
      if (status === 'error') {
        expect(input.attributes('aria-invalid')).toBe('true');
      } else {
        expect(input.attributes('aria-invalid')).toBeUndefined();
      }
    },
  );

  it('supports inline layout when block is false', () => {
    const wrapper = mount(PlInputNumber, { props: { block: false } });
    expect(wrapper.classes()).not.toContain('pl-input-number--block');
  });

  it('forwards class/style to wrapper and native attrs to inner input', () => {
    const wrapper = mount(PlInputNumber, {
      attrs: {
        id: 'qty',
        name: 'quantity',
        required: true,
        'aria-describedby': 'qty-help',
        class: 'custom-wrapper',
        style: 'max-width: 180px',
      },
    });

    expect(wrapper.classes()).toContain('custom-wrapper');
    expect(wrapper.attributes('style')).toContain('max-width: 180px');
    expect(wrapper.attributes('id')).toBeUndefined();

    const input = wrapper.find('input');
    expect(input.attributes('id')).toBe('qty');
    expect(input.attributes('name')).toBe('quantity');
    expect(input.attributes('aria-describedby')).toBe('qty-help');
    expect(input.attributes('aria-invalid')).toBe('false');
  });

  it('does not mark aria-invalid solely because of min/max props', () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 5, min: 0, max: 10 },
    });
    expect(wrapper.find('input').attributes('aria-invalid')).toBeUndefined();
  });

  it('exposes aria value attributes for current number', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 5, min: 0, max: 10, precision: 2 },
    });
    const input = wrapper.find('input');
    expect(input.attributes('aria-valuenow')).toBe('5');
    expect(input.attributes('aria-valuemin')).toBe('0');
    expect(input.attributes('aria-valuemax')).toBe('10');
    expect(input.attributes('aria-valuetext')).toBe('5.00');

    await wrapper.setProps({ modelValue: null });
    expect(wrapper.find('input').attributes('aria-valuenow')).toBeUndefined();
    expect(wrapper.find('input').attributes('aria-valuetext')).toBeUndefined();
  });

  it('uses numeric inputmode when precision is 0', () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 1, precision: 0 },
    });
    expect(wrapper.find('input').attributes('inputmode')).toBe('numeric');
  });

  it('emits update/input/change through typing and blur commit', async () => {
    const wrapper = mount(PlInputNumber, { props: { modelValue: null } });
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('8');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([8]);
    expect(wrapper.emitted('input')?.[0]).toEqual([8]);

    await input.trigger('blur');
    expect(wrapper.emitted('change')?.[0]).toEqual([8, null]);
    expect(wrapper.emitted('blur')).toHaveLength(1);
  });

  it('emits change with real v-model two-way binding', async () => {
    const Comp = {
      components: { PlInputNumber },
      setup() {
        const value = ref<number | null>(1);
        const changes: Array<[number | null, number | null]> = [];
        return {
          value,
          changes,
          onChange(val: number | null, oldVal: number | null) {
            changes.push([val, oldVal]);
          },
        };
      },
      template: '<PlInputNumber v-model="value" @change="onChange" />',
    };
    const wrapper = mount(Comp);
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('8');
    await nextTick();
    expect(wrapper.vm.value).toBe(8);

    await input.trigger('blur');
    await nextTick();
    expect(wrapper.vm.changes).toEqual([[8, 1]]);
  });

  it('emits change when clearing then blurring', async () => {
    const Comp = {
      components: { PlInputNumber },
      setup() {
        const value = ref<number | null>(5);
        const changes: Array<[number | null, number | null]> = [];
        return {
          value,
          changes,
          onChange(val: number | null, oldVal: number | null) {
            changes.push([val, oldVal]);
          },
        };
      },
      template: '<PlInputNumber v-model="value" @change="onChange" />',
    };
    const wrapper = mount(Comp);
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('');
    await nextTick();
    expect(wrapper.vm.value).toBeNull();

    await input.trigger('blur');
    await nextTick();
    expect(wrapper.vm.changes).toEqual([[null, 5]]);
  });

  it('clamps and emits change when invalid text follows an out-of-range live value', async () => {
    const Comp = {
      components: { PlInputNumber },
      setup() {
        const value = ref<number | null>(1);
        const changes: Array<[number | null, number | null]> = [];
        return {
          value,
          changes,
          onChange(val: number | null, oldVal: number | null) {
            changes.push([val, oldVal]);
          },
        };
      },
      template: '<PlInputNumber v-model="value" :max="10" @change="onChange" />',
    };
    const wrapper = mount(Comp);
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('15');
    await nextTick();
    expect(wrapper.vm.value).toBe(15);

    await input.setValue('15a');
    await input.trigger('blur');
    await nextTick();

    expect(wrapper.vm.value).toBe(10);
    expect(wrapper.vm.changes).toEqual([[10, 1]]);
    expect((input.element as HTMLInputElement).value).toBe('10');
  });

  it('syncs display when parent corrects modelValue during typing', async () => {
    const Comp = {
      components: { PlInputNumber },
      setup() {
        const value = ref<number | null>(1);
        return {
          value,
          onUpdate(next: number | null) {
            value.value = next === 100 ? 50 : next;
          },
        };
      },
      template: '<PlInputNumber :model-value="value" @update:model-value="onUpdate" />',
    };
    const wrapper = mount(Comp);
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('100');
    await nextTick();
    await nextTick();

    expect(wrapper.vm.value).toBe(50);
    expect((input.element as HTMLInputElement).value).toBe('50');
  });

  it('emits change on enter with uncontrolled mode after live typing', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { defaultValue: 2 },
    });
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('7');
    await input.trigger('keydown', { key: 'Enter' });

    expect(wrapper.emitted('change')?.[0]).toEqual([7, 2]);
  });

  it('clamps on blur according to min/max/precision', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 1, min: 0, max: 10, precision: 1 },
    });
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('12.56');
    await input.trigger('blur');

    const updates = wrapper.emitted('update:modelValue') ?? [];
    expect(updates[updates.length - 1]).toEqual([10]);
  });

  it('increases and decreases via control buttons and clamps at bounds', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 9, min: 0, max: 10, step: 1 },
    });

    const increase = wrapper.find('.pl-input-number__control--increase');
    const decrease = wrapper.find('.pl-input-number__control--decrease');

    await increase.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([10]);
    expect(wrapper.emitted('change')?.at(-1)).toEqual([10, 9]);

    await wrapper.setProps({ modelValue: 10 });
    await increase.trigger('click');
    expect((wrapper.emitted('update:modelValue') ?? []).filter((item) => item[0] === 11)).toHaveLength(0);

    await decrease.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([9]);
  });

  it('starts from min/max when stepping from null outside zero range', async () => {
    const positive = mount(PlInputNumber, {
      props: { modelValue: null, min: 10, max: 20, step: 1 },
    });
    await positive.find('.pl-input-number__control--increase').trigger('click');
    expect(positive.emitted('update:modelValue')?.at(-1)).toEqual([10]);

    const negative = mount(PlInputNumber, {
      props: { modelValue: null, min: -10, max: -5, step: 1 },
    });
    await negative.find('.pl-input-number__control--increase').trigger('click');
    expect(negative.emitted('update:modelValue')?.at(-1)).toEqual([-10]);

    await negative.setProps({ modelValue: null });
    await negative.find('.pl-input-number__control--decrease').trigger('click');
    expect(negative.emitted('update:modelValue')?.at(-1)).toEqual([-5]);
  });

  it('supports both-side controls layout and centers text by default', () => {
    const wrapper = mount(PlInputNumber, {
      props: { controlsPosition: 'both', modelValue: 1 },
    });
    expect(wrapper.classes()).toContain('pl-input-number--controls-both');
    expect(wrapper.classes()).toContain('pl-input-number--align-center');
    expect(wrapper.findAll('.pl-input-number__control')).toHaveLength(2);
    expect(wrapper.find('.pl-input-number__controls').exists()).toBe(false);
  });

  it('honors explicit align prop', () => {
    const wrapper = mount(PlInputNumber, {
      props: { controlsPosition: 'both', align: 'right', modelValue: 1 },
    });
    expect(wrapper.classes()).toContain('pl-input-number--align-right');
  });

  it('hides controls when controls is false', () => {
    const wrapper = mount(PlInputNumber, { props: { controls: false } });
    expect(wrapper.classes()).not.toContain('pl-input-number--with-controls');
    expect(wrapper.find('.pl-input-number__control').exists()).toBe(false);
  });

  it('responds to ArrowUp / ArrowDown when keyboard is enabled', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 2, step: 2, keyboard: true },
    });
    const input = wrapper.find('input');

    await input.trigger('keydown', { key: 'ArrowUp' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([4]);

    await wrapper.setProps({ modelValue: 4 });
    await input.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2]);
  });

  it('jumps to min/max with Home/End keys', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 5, min: 0, max: 10, keyboard: true },
    });
    const input = wrapper.find('input');

    await input.trigger('keydown', { key: 'Home' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([0]);

    await wrapper.setProps({ modelValue: 0 });
    await input.trigger('keydown', { key: 'End' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([10]);
  });

  it('ignores Arrow keys when keyboard is disabled', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 2, keyboard: false },
    });
    await wrapper.find('input').trigger('keydown', { key: 'ArrowUp' });
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('emits enter safely and suppresses during IME composition', async () => {
    const wrapper = mount(PlInputNumber, { props: { modelValue: 1 } });
    const input = wrapper.find('input');

    await input.trigger('keydown', { key: 'Enter', isComposing: true });
    expect(wrapper.emitted('enter')).toBeUndefined();

    await input.trigger('keydown', { key: 'Enter', keyCode: 229 });
    expect(wrapper.emitted('enter')).toBeUndefined();

    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('enter')).toHaveLength(1);
  });

  it('blocks enter, typing and controls while loading or disabled', async () => {
    const loading = mount(PlInputNumber, {
      props: { modelValue: 1, loading: true },
    });
    const loadingInput = loading.find('input');
    expect(loadingInput.attributes('aria-busy')).toBe('true');
    expect(loadingInput.attributes('readonly')).toBeDefined();
    expect(loading.classes()).toContain('pl-input-number--loading');

    await loadingInput.trigger('keydown', { key: 'Enter' });
    expect(loading.emitted('enter')).toBeUndefined();
    await loadingInput.setValue('9');
    expect(loading.emitted('update:modelValue')).toBeUndefined();
    await loading.find('.pl-input-number__control--increase').trigger('click');
    expect(loading.emitted('update:modelValue')).toBeUndefined();

    const disabled = mount(PlInputNumber, {
      props: { modelValue: 1, disabled: true },
    });
    expect(disabled.classes()).toContain('pl-input-number--disabled');
    await disabled.find('.pl-input-number__control--increase').trigger('click');
    expect(disabled.emitted('update:modelValue')).toBeUndefined();
  });

  it('syncs display text when external modelValue changes while focused', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 3 },
    });
    const input = wrapper.find('input');
    await input.trigger('focus');
    expect((input.element as HTMLInputElement).value).toBe('3');

    await wrapper.setProps({ modelValue: 9 });
    await nextTick();
    expect((input.element as HTMLInputElement).value).toBe('9');
  });

  it('reverts display when controlled parent rejects update on enter', async () => {
    const Comp = {
      components: { PlInputNumber },
      setup() {
        const value = ref<number | null>(4);
        return {
          value,
          onUpdate() {
            // reject updates
          },
        };
      },
      template: '<PlInputNumber :model-value="value" @update:model-value="onUpdate" />',
    };
    const wrapper = mount(Comp);
    const input = wrapper.find('input');

    await input.trigger('focus');
    await input.setValue('8');
    await input.trigger('keydown', { key: 'Enter' });
    await nextTick();
    await nextTick();

    expect((input.element as HTMLInputElement).value).toBe('4');
    expect(wrapper.vm.value).toBe(4);
  });

  it('supports clearable and clears to null', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 3, clearable: true },
    });
    const clear = wrapper.find('.pl-input-number__clear');
    expect(clear.exists()).toBe(true);
    await clear.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('renders prefix / suffix slots', () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 1 },
      slots: {
        prefix: () => '¥',
        suffix: () => '元',
      },
    });
    expect(wrapper.find('.pl-input-number__prefix').text()).toBe('¥');
    expect(wrapper.find('.pl-input-number__suffix').text()).toContain('元');
  });

  it('exposes focus/blur/select/clear/increase/decrease', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { modelValue: 1, min: 0, max: 5 },
      attachTo: document.body,
    });
    const exposed = wrapper.vm as unknown as {
      focus: () => void;
      blur: () => void;
      select: () => void;
      clear: () => void;
      increase: () => void;
      decrease: () => void;
    };
    const input = wrapper.find('input').element as HTMLInputElement;

    exposed.focus();
    expect(document.activeElement).toBe(input);

    exposed.select();
    exposed.increase();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2]);

    await wrapper.setProps({ modelValue: 2 });
    exposed.decrease();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([1]);

    exposed.clear();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null]);

    exposed.blur();
    expect(document.activeElement).not.toBe(input);
    wrapper.unmount();
  });

  it('supports uncontrolled defaultValue', async () => {
    const wrapper = mount(PlInputNumber, {
      props: { defaultValue: 4, step: 1 },
    });
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe('4');
    await wrapper.find('.pl-input-number__control--increase').trigger('click');
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe('5');
  });

  it('keeps multiple instances independent', async () => {
    const Comp = {
      components: { PlInputNumber },
      setup() {
        const a = ref<number | null>(1);
        const b = ref<number | null>(2);
        return { a, b };
      },
      template: `
        <div>
          <PlInputNumber v-model="a" class="a" />
          <PlInputNumber v-model="b" class="b" />
        </div>
      `,
    };
    const wrapper = mount(Comp);
    await wrapper.find('.a .pl-input-number__control--increase').trigger('click');
    await nextTick();
    expect(wrapper.find('.a input').element).toHaveProperty('value', '2');
    expect(wrapper.find('.b input').element).toHaveProperty('value', '2');
  });

  it('restores previous value when blur receives invalid text', async () => {
    const wrapper = mount(PlInputNumber, { props: { modelValue: 6 } });
    const input = wrapper.find('input');
    await input.trigger('focus');
    await input.setValue('abc');
    await input.trigger('blur');
    expect((input.element as HTMLInputElement).value).toBe('6');
  });
});
