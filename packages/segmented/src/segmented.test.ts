/* eslint-disable vue/one-component-per-file */
import { describe, expect, it, vi } from 'vitest';
import { computed, defineComponent, h, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import {
  FORM_ITEM_SHARED_CONTEXT_KEY,
  type FormItemSharedContext,
} from '@peili-ui/shared';
import PlSegmented from './segmented.vue';
import type {
  SegmentedOption,
  SegmentedSize,
  SegmentedStatus,
  SegmentedValue,
  SegmentedVariant,
} from './props';

function flushPromises() {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

const basicOptions: SegmentedOption[] = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
];

function checkedMap(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll('input[type="radio"]').map((input) => ({
    value: (input.element as HTMLInputElement).value,
    checked: (input.element as HTMLInputElement).checked,
  }));
}

describe('PlSegmented', () => {
  it('renders radiogroup with native radios and default classes', () => {
    const wrapper = mount(PlSegmented, {
      props: {
        options: basicOptions,
        modelValue: 'week',
        'aria-label': '时间粒度',
      },
    });

    expect(wrapper.classes()).toContain('pl-segmented');
    expect(wrapper.classes()).toContain('pl-segmented--default');
    expect(wrapper.attributes('role')).toBe('radiogroup');
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');

    const inputs = wrapper.findAll('input[type="radio"]');
    expect(inputs).toHaveLength(3);
    expect((inputs[1].element as HTMLInputElement).checked).toBe(true);
    expect(wrapper.findAll('.pl-segmented__item--active')).toHaveLength(1);
    expect(wrapper.find('.pl-segmented__item--active .pl-segmented__label').text()).toBe('周');
  });

  it('supports controlled v-model and uncontrolled defaultValue', async () => {
    const Host = defineComponent({
      components: { PlSegmented },
      setup() {
        const view = ref<SegmentedValue>('day');
        return { view, options: basicOptions };
      },
      template: '<PlSegmented v-model="view" :options="options" aria-label="视图" />',
    });

    const wrapper = mount(Host);
    const segmented = wrapper.findComponent(PlSegmented);
    const inputs = segmented.findAll('input[type="radio"]');

    await inputs[2].setValue(true);
    await nextTick();
    expect(wrapper.vm.view).toBe('month');
    expect(segmented.emitted('change')?.[0]).toEqual(['month']);

    const uncontrolled = mount(PlSegmented, {
      props: {
        defaultValue: 'day',
        options: basicOptions,
        'aria-label': '非受控',
      },
    });
    await uncontrolled.findAll('input[type="radio"]')[1].setValue(true);
    await nextTick();
    expect(uncontrolled.emitted('update:modelValue')?.[0]).toEqual(['week']);
    expect(uncontrolled.emitted('change')?.[0]).toEqual(['week']);
    expect(uncontrolled.findAll('.pl-segmented__item--active')).toHaveLength(1);
  });

  it('renders variants, sizes, block, status, icons and option slot', () => {
    const variants: SegmentedVariant[] = ['default', 'outline'];
    variants.forEach((variant) => {
      const w = mount(PlSegmented, {
        props: { variant, options: basicOptions },
      });
      expect(w.classes()).toContain(`pl-segmented--${variant}`);
    });

    const sizes: SegmentedSize[] = ['xs', 'small', 'large'];
    sizes.forEach((size) => {
      const w = mount(PlSegmented, {
        props: { size, options: basicOptions },
      });
      expect(w.classes()).toContain(`pl-segmented--${size}`);
    });

    const statuses: SegmentedStatus[] = ['error', 'warning', 'success'];
    statuses.forEach((status) => {
      const w = mount(PlSegmented, {
        props: { status, options: basicOptions },
      });
      expect(w.classes()).toContain(`pl-segmented--status-${status}`);
      if (status === 'error') {
        expect(w.attributes('aria-invalid')).toBe('true');
      }
    });

    const iconOptions: SegmentedOption[] = [
      { value: 'list', icon: 'menu', ariaLabel: '列表' },
      { value: 'grid', icon: 'filter', ariaLabel: '宫格' },
    ];
    const withIcons = mount(PlSegmented, {
      props: {
        options: iconOptions,
        modelValue: 'list',
        block: true,
      },
      slots: {
        option: ({ option }: { option: SegmentedOption }) => h('span', { class: 'custom-opt' }, String(option.value)),
      },
    });
    expect(withIcons.classes()).toContain('pl-segmented--block');
    expect(withIcons.findAll('.custom-opt')).toHaveLength(2);
    expect(withIcons.find('input').attributes('aria-label')).toBe('列表');
  });

  it('blocks selection when disabled, readonly, loading, or option.disabled', async () => {
    const disabled = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        disabled: true,
      },
    });
    expect(disabled.attributes('aria-disabled')).toBe('true');
    expect(disabled.find('input').attributes('disabled')).toBeDefined();
    await disabled.findAll('.pl-segmented__item')[1].trigger('click');
    await nextTick();
    expect(disabled.emitted('update:modelValue')).toBeUndefined();
    expect(checkedMap(disabled)).toEqual([
      { value: 'day', checked: true },
      { value: 'week', checked: false },
      { value: 'month', checked: false },
    ]);

    const readonly = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        readonly: true,
      },
    });
    expect(readonly.attributes('aria-readonly')).toBe('true');
    expect(readonly.find('input').attributes('aria-readonly')).toBeUndefined();
    await readonly.findAll('input')[1].setValue(true);
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    expect(checkedMap(readonly)[0].checked).toBe(true);

    const loading = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        loading: true,
      },
      attachTo: document.body,
    });
    expect(loading.attributes('aria-busy')).toBe('true');
    expect(loading.find('.pl-segmented__item--loading .pl-segmented__loading').exists()).toBe(true);
    expect(loading.find('input').attributes('disabled')).toBeUndefined();
    expect(loading.find('input').attributes('aria-disabled')).toBe('true');

    const focused = loading.find('input').element as HTMLInputElement;
    focused.focus();
    expect(document.activeElement).toBe(focused);
    await loading.findAll('input')[1].setValue(true);
    expect(loading.emitted('update:modelValue')).toBeUndefined();
    expect(document.activeElement).toBe(focused);
    expect(checkedMap(loading)[0].checked).toBe(true);
    loading.unmount();

    const optionDisabled = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: [
          { label: '日', value: 'day' },
          { label: '周', value: 'week', disabled: true },
        ],
      },
    });
    expect(optionDisabled.findAll('.pl-segmented__item--disabled')).toHaveLength(1);
    await optionDisabled.findAll('input')[1].setValue(true);
    expect(optionDisabled.emitted('update:modelValue')).toBeUndefined();
  });

  it('keeps native checked in sync when beforeChange cancels or controlled value stays', async () => {
    const syncBlock = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        beforeChange: () => false,
      },
    });
    await syncBlock.findAll('input')[1].setValue(true);
    await nextTick();
    expect(syncBlock.emitted('update:modelValue')).toBeUndefined();
    expect(checkedMap(syncBlock)).toEqual([
      { value: 'day', checked: true },
      { value: 'week', checked: false },
      { value: 'month', checked: false },
    ]);

    const Host = defineComponent({
      components: { PlSegmented },
      setup() {
        const view = ref<SegmentedValue>('day');
        return {
          view,
          options: basicOptions,
          onUpdate() {
            /* 故意不更新受控值 */
          },
        };
      },
      template: `
        <PlSegmented
          :model-value="view"
          :options="options"
          aria-label="受控"
          @update:model-value="onUpdate"
        />
      `,
    });
    const controlled = mount(Host);
    const segmented = controlled.findComponent(PlSegmented);
    await segmented.findAll('input')[2].setValue(true);
    await nextTick();
    expect(checkedMap(segmented)).toEqual([
      { value: 'day', checked: true },
      { value: 'week', checked: false },
      { value: 'month', checked: false },
    ]);
  });

  it('supports async beforeChange interception without unhandled rejection', async () => {
    let resolveHook: ((value: boolean) => void) | undefined;
    const beforeChange = vi.fn(() => new Promise<boolean>((resolve) => {
      resolveHook = resolve;
    }));

    const wrapper = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        beforeChange,
      },
      attachTo: document.body,
    });

    const currentInput = wrapper.findAll('input')[0].element as HTMLInputElement;
    currentInput.focus();
    await wrapper.findAll('input')[1].setValue(true);
    expect(beforeChange).toHaveBeenCalledWith('week');
    expect(wrapper.classes()).toContain('pl-segmented--loading');
    expect(wrapper.find('.pl-segmented__item--loading .pl-segmented__loading').exists()).toBe(true);
    expect(wrapper.find('.pl-segmented__body--inert').exists()).toBe(true);
    expect(wrapper.find('input').attributes('disabled')).toBeUndefined();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(checkedMap(wrapper)[0].checked).toBe(true);
    expect(
      document.activeElement === currentInput
      || wrapper.element.contains(document.activeElement),
    ).toBe(true);

    resolveHook?.(true);
    await flushPromises();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['week']);
    expect(wrapper.classes()).not.toContain('pl-segmented--loading');
    wrapper.unmount();

    const rejected = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        beforeChange: () => Promise.reject(new Error('blocked')),
      },
    });
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    await rejected.findAll('input')[1].setValue(true);
    await flushPromises();
    await nextTick();
    expect(rejected.emitted('update:modelValue')).toBeUndefined();
    expect(checkedMap(rejected)[0].checked).toBe(true);
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it('ignores stale async beforeChange after unmount or option removal', async () => {
    let resolveHook: ((value: boolean) => void) | undefined;
    const wrapper = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        beforeChange: () => new Promise<boolean>((resolve) => {
          resolveHook = resolve;
        }),
      },
    });

    await wrapper.findAll('input')[1].setValue(true);
    wrapper.unmount();
    resolveHook?.(true);
    await flushPromises();
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    let resolveLater: ((value: boolean) => void) | undefined;
    const live = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        beforeChange: () => new Promise<boolean>((resolve) => {
          resolveLater = resolve;
        }),
      },
    });
    await live.findAll('input')[1].setValue(true);
    await live.setProps({
      options: [{ label: '日', value: 'day' }],
    });
    resolveLater?.(true);
    await flushPromises();
    await nextTick();
    expect(live.emitted('update:modelValue')).toBeUndefined();
    expect(checkedMap(live)[0].checked).toBe(true);
  });

  it('blocks keyboard activation while readonly or loading', async () => {
    const readonly = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        readonly: true,
      },
    });
    await readonly.find('input').trigger('keydown', { key: 'ArrowRight' });
    await readonly.find('input').trigger('keydown', { key: ' ' });
    expect(readonly.emitted('update:modelValue')).toBeUndefined();

    const loading = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        loading: true,
      },
    });
    await loading.find('input').trigger('keydown', { key: 'ArrowLeft' });
    await loading.find('input').trigger('keydown', { key: ' ' });
    expect(loading.emitted('update:modelValue')).toBeUndefined();
  });

  it('resets uncontrolled value on native form reset', async () => {
    const Host = defineComponent({
      components: { PlSegmented },
      setup() {
        return { options: basicOptions };
      },
      template: `
        <form>
          <PlSegmented default-value="day" :options="options" name="granularity" aria-label="粒度" />
        </form>
      `,
    });
    const wrapper = mount(Host);
    const segmented = wrapper.findComponent(PlSegmented);
    await segmented.findAll('input')[1].setValue(true);
    await nextTick();
    expect(checkedMap(segmented)[1].checked).toBe(true);

    wrapper.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(checkedMap(segmented)).toEqual([
      { value: 'day', checked: true },
      { value: 'week', checked: false },
      { value: 'month', checked: false },
    ]);
  });

  it('binds form reset even when options start empty, and distinguishes 1 vs "1"', async () => {
    const Host = defineComponent({
      components: { PlSegmented },
      setup() {
        const options = ref<SegmentedOption[]>([]);
        return { options };
      },
      template: `
        <form>
          <PlSegmented default-value="day" :options="options" name="async" aria-label="异步选项" />
        </form>
      `,
    });
    const wrapper = mount(Host);
    const segmented = wrapper.findComponent(PlSegmented);
    expect(segmented.findAll('input')).toHaveLength(0);

    await wrapper.setProps({}); // keep host mounted
    wrapper.vm.options = basicOptions;
    await nextTick();
    await segmented.findAll('input')[1].setValue(true);
    await nextTick();
    expect(checkedMap(segmented)[1].checked).toBe(true);

    wrapper.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(checkedMap(segmented)[0].checked).toBe(true);

    const typed = mount(PlSegmented, {
      props: {
        modelValue: 1,
        options: [
          { label: '数字', value: 1 },
          { label: '字符串', value: '1' },
        ],
      },
    });
    expect(checkedMap(typed)).toEqual([
      { value: '1', checked: true },
      { value: '1', checked: false },
    ]);
  });

  it('inherits FormItem size/disabled/status and respects explicit aria-invalid', async () => {
    const onFieldChange = vi.fn();
    const onFieldBlur = vi.fn();
    const formItem: FormItemSharedContext = {
      inputId: computed(() => 'field-input'),
      labelId: computed(() => 'field-label'),
      describedbyId: computed(() => 'field-desc'),
      status: computed(() => 'warning'),
      validateState: computed(() => 'warning'),
      size: computed(() => 'large'),
      disabled: computed(() => true),
      readonly: computed(() => undefined),
      required: computed(() => true),
      hasValidation: computed(() => true),
      claimInputId: vi.fn(),
      releaseInputId: vi.fn(),
      isPrimaryControl: () => false,
      markGroupControl: vi.fn(),
      unmarkGroupControl: vi.fn(),
      registerControl: vi.fn(),
      unregisterControl: vi.fn(),
      onFieldInput: vi.fn(),
      onFieldChange,
      onFieldBlur,
    };

    const wrapper = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: formItem,
        },
      },
    });

    expect(wrapper.classes()).toContain('pl-segmented--large');
    expect(wrapper.classes()).toContain('pl-segmented--disabled');
    expect(wrapper.classes()).toContain('pl-segmented--status-warning');
    expect(wrapper.attributes('aria-labelledby')).toBe('field-label');
    expect(wrapper.attributes('aria-describedby')).toBe('field-desc');
    expect(wrapper.attributes('aria-required')).toBe('true');
    expect(formItem.claimInputId).not.toHaveBeenCalled();
    expect(formItem.markGroupControl).toHaveBeenCalled();

    const withExplicitInvalid = mount(PlSegmented, {
      props: {
        modelValue: 'day',
        options: basicOptions,
        status: 'default',
      },
      attrs: {
        'aria-invalid': 'true',
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: {
            ...formItem,
            status: computed(() => 'default' as const),
            disabled: computed(() => undefined),
            size: computed(() => undefined),
            hasValidation: computed(() => true),
          },
        },
      },
    });
    expect(withExplicitInvalid.attributes('aria-invalid')).toBe('true');
  });

  it('exposes focus/blur/select and keeps unique names across instances', async () => {
    const first = mount(PlSegmented, {
      props: { options: basicOptions, modelValue: 'day' },
      attachTo: document.body,
    });
    const second = mount(PlSegmented, {
      props: { options: basicOptions, modelValue: 'week' },
      attachTo: document.body,
    });

    const nameA = first.find('input').attributes('name');
    const nameB = second.find('input').attributes('name');
    expect(nameA).toBeTruthy();
    expect(nameB).toBeTruthy();
    expect(nameA).not.toBe(nameB);

    const vm = first.vm as unknown as {
      focus: () => void;
      blur: () => void;
      select: (value: SegmentedValue) => void;
    };
    vm.focus();
    expect(document.activeElement).toBe(first.find('input').element);

    vm.select('month');
    await nextTick();
    expect(first.emitted('update:modelValue')?.[0]).toEqual(['month']);

    vm.blur();
    expect(document.activeElement === first.find('input').element).toBe(false);

    first.unmount();
    second.unmount();
  });
});
