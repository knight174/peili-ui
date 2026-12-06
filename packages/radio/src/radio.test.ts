/* eslint-disable vue/one-component-per-file */
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import PlRadio from './radio.vue';
import PlRadioGroup from './radio-group.vue';
import type {
  RadioSize,
  RadioStatus,
  RadioValue,
  RadioVariant,
} from './props';

function flushPromises() {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

describe('PlRadio', () => {
  it('renders native radio input with default classes and a11y attributes', () => {
    const wrapper = mount(PlRadio, {
      props: { value: 'pro' },
      slots: { default: '专业版' },
    });
    expect(wrapper.classes()).toContain('pl-radio');
    expect(wrapper.classes()).toContain('pl-radio--default');
    expect(wrapper.classes()).not.toContain('pl-radio--checked');

    const input = wrapper.find('input[type="radio"]');
    expect(input.exists()).toBe(true);
    expect(input.attributes('value')).toBe('pro');
    expect(input.attributes('aria-checked')).toBe('false');
    expect((input.element as HTMLInputElement).checked).toBe(false);

    const label = wrapper.find('.pl-radio__label');
    expect(label.text()).toBe('专业版');
    expect(input.attributes('aria-labelledby')).toBe(label.attributes('id'));
  });

  it('supports standalone controlled v-model and uncontrolled defaultChecked', async () => {
    const Host = defineComponent({
      components: { PlRadio },
      setup() {
        const plan = ref<RadioValue>('free');
        return { plan };
      },
      template: `
        <div>
          <PlRadio v-model="plan" value="free" name="plan">免费版</PlRadio>
          <PlRadio v-model="plan" value="pro" name="plan">专业版</PlRadio>
        </div>
      `,
    });

    const wrapper = mount(Host);
    const radios = wrapper.findAllComponents(PlRadio);
    expect(radios[0].classes()).toContain('pl-radio--checked');
    expect(radios[1].classes()).not.toContain('pl-radio--checked');

    await radios[1].find('.pl-radio__circle').trigger('click');
    await nextTick();
    expect(wrapper.vm.plan).toBe('pro');
    expect(radios[0].classes()).not.toContain('pl-radio--checked');
    expect(radios[1].classes()).toContain('pl-radio--checked');

    const uncontrolled = mount(PlRadio, {
      props: { defaultChecked: false, value: 'yes' },
    });
    await uncontrolled.find('.pl-radio__circle').trigger('click');
    await nextTick();
    expect(uncontrolled.classes()).toContain('pl-radio--checked');
    expect(uncontrolled.emitted('change')?.[0]).toEqual(['yes']);
  });

  it('renders variants, sizes, labelPlacement, block, slots, and aria-describedby', () => {
    const variants: RadioVariant[] = ['default', 'success', 'warning', 'destructive', 'outline'];
    variants.forEach((variant) => {
      const w = mount(PlRadio, { props: { variant } });
      expect(w.classes()).toContain(`pl-radio--${variant}`);
    });

    const sizes: RadioSize[] = ['xs', 'small', 'large'];
    sizes.forEach((size) => {
      const w = mount(PlRadio, { props: { size } });
      expect(w.classes()).toContain(`pl-radio--${size}`);
    });

    const w = mount(PlRadio, {
      props: { labelPlacement: 'start', block: true },
      attrs: { 'aria-describedby': 'plan-note' },
      slots: {
        default: '企业版',
        description: '包含专属客户经理与 SLA 保障',
        prefix: () => h('span', { class: 'r-prefix' }, 'P'),
        suffix: () => h('span', { class: 'r-suffix' }, 'S'),
      },
    });
    expect(w.classes()).toContain('pl-radio--label-start');
    expect(w.classes()).toContain('pl-radio--block');
    expect(w.classes()).toContain('pl-radio--with-description');
    expect(w.find('.r-prefix').exists()).toBe(true);
    expect(w.find('.r-suffix').exists()).toBe(true);

    const desc = w.find('.pl-radio__description');
    const describedBy = w.find('input').attributes('aria-describedby') ?? '';
    expect(describedBy).toContain('plan-note');
    expect(describedBy).toContain(desc.attributes('id') ?? '');
  });

  it('blocks selection when disabled, readonly, or loading', async () => {
    const disabledWrapper = mount(PlRadio, {
      props: { modelValue: 'a', value: 'b', disabled: true },
    });
    expect(disabledWrapper.find('input').attributes('disabled')).toBeDefined();
    expect(disabledWrapper.find('input').attributes('aria-disabled')).toBe('true');
    await disabledWrapper.find('.pl-radio__circle').trigger('click');
    expect(disabledWrapper.emitted('update:modelValue')).toBeUndefined();

    const readonlyWrapper = mount(PlRadio, {
      props: { modelValue: 'a', value: 'b', readonly: true },
    });
    expect(readonlyWrapper.find('input').attributes('aria-readonly')).toBe('true');
    await readonlyWrapper.find('.pl-radio__circle').trigger('click');
    expect(readonlyWrapper.emitted('update:modelValue')).toBeUndefined();

    const loadingWrapper = mount(PlRadio, {
      props: { modelValue: 'a', value: 'b', loading: true },
    });
    expect(loadingWrapper.find('input').attributes('aria-busy')).toBe('true');
    expect(loadingWrapper.find('.pl-radio__loading').exists()).toBe(true);
    await loadingWrapper.find('.pl-radio__circle').trigger('click');
    expect(loadingWrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('syncs validation status and exposes focus/blur/select', async () => {
    const statuses: RadioStatus[] = ['error', 'warning', 'success'];
    statuses.forEach((status) => {
      const w = mount(PlRadio, { props: { status } });
      expect(w.classes()).toContain(`pl-radio--status-${status}`);
      if (status === 'error') {
        expect(w.find('input').attributes('aria-invalid')).toBe('true');
      }
    });

    const wrapper = mount(PlRadio, {
      props: { value: 'opt1' },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as { focus: () => void; blur: () => void; select: () => void };
    vm.focus();
    expect(document.activeElement).toBe(wrapper.find('input').element);
    vm.select();
    await nextTick();
    expect(wrapper.classes()).toContain('pl-radio--checked');
    vm.blur();
    expect(document.activeElement).not.toBe(wrapper.find('input').element);
    wrapper.unmount();
  });
});

describe('PlRadioGroup', () => {
  it('provides role="radiogroup", auto-generated shared name, exclusivity, and inheritance', async () => {
    const Host = defineComponent({
      components: { PlRadio, PlRadioGroup },
      setup() {
        const value = ref<RadioValue>('monthly');
        const changes: RadioValue[] = [];
        const onChange = (v: RadioValue) => changes.push(v);
        return { value, changes, onChange };
      },
      template: `
        <PlRadioGroup
          v-model="value"
          orientation="vertical"
          variant="success"
          size="large"
          :block="true"
          @change="onChange"
        >
          <PlRadio value="monthly">按月付费</PlRadio>
          <PlRadio value="yearly" variant="warning" size="small">按年付费</PlRadio>
          <PlRadio value="enterprise" :disabled="true">企业定制</PlRadio>
        </PlRadioGroup>
      `,
    });

    const wrapper = mount(Host);
    const group = wrapper.find('.pl-radio-group');
    expect(group.attributes('role')).toBe('radiogroup');
    expect(group.attributes('aria-orientation')).toBe('vertical');
    expect(group.classes()).toContain('pl-radio-group--vertical');
    expect(group.classes()).toContain('pl-radio-group--block');

    const radios = wrapper.findAllComponents(PlRadio);
    const sharedName = radios[0].find('input').attributes('name');
    expect(sharedName).toBeTruthy();
    expect(radios[1].find('input').attributes('name')).toBe(sharedName);
    expect(radios[2].find('input').attributes('name')).toBe(sharedName);

    expect(radios[0].classes()).toContain('pl-radio--checked');
    expect(radios[0].classes()).toContain('pl-radio--success');
    expect(radios[0].classes()).toContain('pl-radio--large');
    expect(radios[1].classes()).toContain('pl-radio--warning');
    expect(radios[1].classes()).toContain('pl-radio--small');

    // Re-clicking already checked option does not emit duplicate change
    await radios[0].find('.pl-radio__circle').trigger('click');
    await nextTick();
    expect(wrapper.vm.changes).toEqual([]);

    // Clicking second option switches selection
    await radios[1].find('.pl-radio__circle').trigger('click');
    await nextTick();
    expect(wrapper.vm.value).toBe('yearly');
    expect(wrapper.vm.changes).toEqual(['yearly']);
    expect(radios[0].classes()).not.toContain('pl-radio--checked');
    expect(radios[1].classes()).toContain('pl-radio--checked');

    // Disabled item cannot be selected
    await radios[2].find('.pl-radio__circle').trigger('click');
    await nextTick();
    expect(wrapper.vm.value).toBe('yearly');
  });

  it('supports uncontrolled defaultValue and async group beforeChange interception', async () => {
    let resolveHook!: (v: boolean) => void;
    const beforeChange = vi.fn(() => new Promise<boolean>((resolve) => {
      resolveHook = resolve;
    }));

    const Host = defineComponent({
      components: { PlRadio, PlRadioGroup },
      setup() {
        return { beforeChange };
      },
      template: `
        <PlRadioGroup default-value="a" name="billing" :before-change="beforeChange">
          <PlRadio value="a">选项 A</PlRadio>
          <PlRadio value="b">选项 B</PlRadio>
        </PlRadioGroup>
      `,
    });

    const wrapper = mount(Host);
    const radios = wrapper.findAllComponents(PlRadio);
    expect(radios[0].find('input').attributes('name')).toBe('billing');
    expect(radios[0].classes()).toContain('pl-radio--checked');

    await radios[1].find('.pl-radio__circle').trigger('click');
    await nextTick();
    expect(beforeChange).toHaveBeenCalledWith('b');
    expect(radios[1].classes()).toContain('pl-radio--loading');
    expect(radios[0].classes()).toContain('pl-radio--checked');

    resolveHook(true);
    await flushPromises();
    await nextTick();
    expect(radios[1].classes()).not.toContain('pl-radio--loading');
    expect(radios[1].classes()).toContain('pl-radio--checked');
    expect(radios[0].classes()).not.toContain('pl-radio--checked');
  });
});
