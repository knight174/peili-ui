/* eslint-disable vue/one-component-per-file */
import { describe, expect, it, vi } from 'vitest';
import { computed, defineComponent, h, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import PlCheckbox from './checkbox.vue';
import PlCheckboxGroup from './checkbox-group.vue';
import type {
  CheckboxSize,
  CheckboxStatus,
  CheckboxValue,
  CheckboxVariant,
} from './props';

function flushPromises() {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

describe('PlCheckbox', () => {
  it('renders native checkbox input with default classes and a11y attributes', () => {
    const wrapper = mount(PlCheckbox, {
      slots: { default: '同意协议' },
    });
    expect(wrapper.classes()).toContain('pl-checkbox');
    expect(wrapper.classes()).toContain('pl-checkbox--default');
    expect(wrapper.classes()).not.toContain('pl-checkbox--checked');
    expect(wrapper.classes()).not.toContain('pl-checkbox--indeterminate');

    const input = wrapper.find('input[type="checkbox"]');
    expect(input.exists()).toBe(true);
    expect(input.attributes('aria-checked')).toBe('false');
    expect((input.element as HTMLInputElement).checked).toBe(false);
    expect((input.element as HTMLInputElement).indeterminate).toBe(false);

    const label = wrapper.find('.pl-checkbox__label');
    expect(label.text()).toBe('同意协议');
    expect(input.attributes('aria-labelledby')).toBe(label.attributes('id'));
  });

  it('supports controlled v-model and uncontrolled defaultChecked', async () => {
    const Host = defineComponent({
      components: { PlCheckbox },
      setup() {
        const checked = ref(false);
        const changes: CheckboxValue[] = [];
        const onChange = (val: CheckboxValue) => changes.push(val);
        return { checked, changes, onChange };
      },
      template: '<PlCheckbox v-model="checked" @change="onChange">订阅推送</PlCheckbox>',
    });

    const controlled = mount(Host);
    await controlled.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(controlled.vm.checked).toBe(true);
    expect(controlled.vm.changes).toEqual([true]);
    expect(controlled.find('.pl-checkbox').classes()).toContain('pl-checkbox--checked');
    expect(controlled.find('input').attributes('aria-checked')).toBe('true');

    await controlled.find('.pl-checkbox__label').trigger('click');
    await nextTick();
    expect(controlled.vm.checked).toBe(false);
    expect(controlled.vm.changes).toEqual([true, false]);

    const uncontrolled = mount(PlCheckbox, {
      props: { defaultChecked: true },
    });
    expect(uncontrolled.classes()).toContain('pl-checkbox--checked');
    await uncontrolled.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(uncontrolled.classes()).not.toContain('pl-checkbox--checked');
    expect(uncontrolled.emitted('change')?.[0]).toEqual([false]);
  });

  it('supports custom checkedValue and uncheckedValue', async () => {
    const Host = defineComponent({
      components: { PlCheckbox },
      setup() {
        const val = ref<CheckboxValue>('no');
        return { val };
      },
      template: '<PlCheckbox v-model="val" checked-value="yes" unchecked-value="no" />',
    });

    const wrapper = mount(Host);
    const input = wrapper.find('input[type="checkbox"]');
    expect(input.attributes('value')).toBe('yes');
    expect(input.attributes('aria-checked')).toBe('false');

    await wrapper.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.val).toBe('yes');
    expect(input.attributes('aria-checked')).toBe('true');

    await wrapper.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.val).toBe('no');
  });

  it('handles indeterminate DOM property, aria-checked="mixed", and dash indicator', async () => {
    const wrapper = mount(PlCheckbox, {
      props: {
        modelValue: false,
        indeterminate: true,
      },
    });
    const input = wrapper.find('input[type="checkbox"]');
    expect(wrapper.classes()).toContain('pl-checkbox--indeterminate');
    expect(input.attributes('aria-checked')).toBe('mixed');
    expect((input.element as HTMLInputElement).indeterminate).toBe(true);
    expect(wrapper.find('svg line').exists()).toBe(true);

    // Native click resets DOM indeterminate; controlled prop must re-sync it
    await wrapper.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect((input.element as HTMLInputElement).indeterminate).toBe(true);

    await wrapper.setProps({ indeterminate: false, modelValue: true });
    await nextTick();
    expect(wrapper.classes()).not.toContain('pl-checkbox--indeterminate');
    expect(wrapper.classes()).toContain('pl-checkbox--checked');
    expect(input.attributes('aria-checked')).toBe('true');
    expect((input.element as HTMLInputElement).indeterminate).toBe(false);
    expect(wrapper.find('svg polyline').exists()).toBe(true);
  });

  it('renders variants, sizes, labelPlacement, block, and description aria-describedby', () => {
    const variants: CheckboxVariant[] = ['default', 'success', 'warning', 'destructive', 'outline'];
    variants.forEach((variant) => {
      const w = mount(PlCheckbox, { props: { variant } });
      expect(w.classes()).toContain(`pl-checkbox--${variant}`);
    });

    const sizes: CheckboxSize[] = ['xs', 'small', 'large'];
    sizes.forEach((size) => {
      const w = mount(PlCheckbox, { props: { size } });
      expect(w.classes()).toContain(`pl-checkbox--${size}`);
    });

    const w = mount(PlCheckbox, {
      props: { labelPlacement: 'start', block: true },
      attrs: { 'aria-describedby': 'ext-hint' },
      slots: {
        default: '安全通知',
        description: '登录异常时发送邮件提醒',
        prefix: () => h('span', { class: 'my-prefix' }, 'P'),
        suffix: () => h('span', { class: 'my-suffix' }, 'S'),
      },
    });
    expect(w.classes()).toContain('pl-checkbox--label-start');
    expect(w.classes()).toContain('pl-checkbox--block');
    expect(w.classes()).toContain('pl-checkbox--with-description');
    expect(w.find('.my-prefix').exists()).toBe(true);
    expect(w.find('.my-suffix').exists()).toBe(true);

    const desc = w.find('.pl-checkbox__description');
    expect(desc.text()).toBe('登录异常时发送邮件提醒');
    const describedBy = w.find('input').attributes('aria-describedby') ?? '';
    expect(describedBy).toContain('ext-hint');
    expect(describedBy).toContain(desc.attributes('id') ?? '');
  });

  it('blocks toggling when disabled, readonly, or loading', async () => {
    const disabledWrapper = mount(PlCheckbox, {
      props: { modelValue: false, disabled: true },
    });
    const disabledInput = disabledWrapper.find('input');
    expect(disabledInput.attributes('disabled')).toBeDefined();
    expect(disabledInput.attributes('aria-disabled')).toBe('true');
    await disabledWrapper.find('.pl-checkbox__box').trigger('click');
    expect(disabledWrapper.emitted('update:modelValue')).toBeUndefined();

    const readonlyWrapper = mount(PlCheckbox, {
      props: { modelValue: false, readonly: true },
    });
    expect(readonlyWrapper.find('input').attributes('aria-readonly')).toBe('true');
    await readonlyWrapper.find('.pl-checkbox__box').trigger('click');
    expect(readonlyWrapper.emitted('update:modelValue')).toBeUndefined();

    const loadingWrapper = mount(PlCheckbox, {
      props: { modelValue: false, loading: true },
    });
    expect(loadingWrapper.find('input').attributes('aria-busy')).toBe('true');
    expect(loadingWrapper.find('input').attributes('aria-disabled')).toBe('true');
    expect(loadingWrapper.find('.pl-checkbox__loading').exists()).toBe(true);
    await loadingWrapper.find('.pl-checkbox__box').trigger('click');
    expect(loadingWrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('supports sync and async beforeChange hooks', async () => {
    const rejectSync = vi.fn(() => false);
    const syncWrapper = mount(PlCheckbox, {
      props: { modelValue: false, beforeChange: rejectSync },
    });
    await syncWrapper.find('.pl-checkbox__box').trigger('click');
    expect(rejectSync).toHaveBeenCalledWith(true);
    expect(syncWrapper.emitted('update:modelValue')).toBeUndefined();

    let resolveHook!: (v: boolean) => void;
    const asyncHook = vi.fn(() => new Promise<boolean>((resolve) => {
      resolveHook = resolve;
    }));
    const asyncWrapper = mount(PlCheckbox, {
      props: { defaultChecked: false, beforeChange: asyncHook },
    });
    await asyncWrapper.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(asyncWrapper.classes()).toContain('pl-checkbox--loading');
    expect(asyncWrapper.find('input').attributes('aria-busy')).toBe('true');

    resolveHook(true);
    await flushPromises();
    await nextTick();
    expect(asyncWrapper.classes()).not.toContain('pl-checkbox--loading');
    expect(asyncWrapper.classes()).toContain('pl-checkbox--checked');
    expect(asyncWrapper.emitted('change')?.[0]).toEqual([true]);
  });

  it('syncs validation status and native required constraint lifecycle', async () => {
    const statuses: CheckboxStatus[] = ['error', 'warning', 'success'];
    statuses.forEach((status) => {
      const w = mount(PlCheckbox, { props: { status } });
      expect(w.classes()).toContain(`pl-checkbox--status-${status}`);
      if (status === 'error') {
        expect(w.find('input').attributes('aria-invalid')).toBe('true');
      }
    });

    const FormHost = defineComponent({
      components: { PlCheckbox },
      setup() {
        const agreed = ref(false);
        return { agreed };
      },
      template: '<form><PlCheckbox v-model="agreed" required>同意条款</PlCheckbox></form>',
    });

    const wrapper = mount(FormHost);
    const input = wrapper.find('input');
    expect(input.attributes('aria-invalid')).toBe('false');

    await input.trigger('invalid');
    await nextTick();
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(wrapper.find('.pl-checkbox').classes()).toContain('pl-checkbox--status-error');

    await wrapper.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.agreed).toBe(true);
    expect(input.attributes('aria-invalid')).toBe('false');

    wrapper.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(wrapper.find('.pl-checkbox').classes()).not.toContain('pl-checkbox--status-error');
  });

  it('exposes focus, blur, and toggle methods', async () => {
    const wrapper = mount(PlCheckbox, {
      props: { defaultChecked: false },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as { focus: () => void; blur: () => void; toggle: () => void };
    vm.focus();
    expect(document.activeElement).toBe(wrapper.find('input').element);
    vm.toggle();
    await nextTick();
    expect(wrapper.classes()).toContain('pl-checkbox--checked');
    vm.blur();
    expect(document.activeElement).not.toBe(wrapper.find('input').element);
    wrapper.unmount();
  });
});

describe('PlCheckboxGroup', () => {
  it('manages array v-model, name propagation, inheritance, and child overrides', async () => {
    const Host = defineComponent({
      components: { PlCheckbox, PlCheckboxGroup },
      setup() {
        const selected = ref<CheckboxValue[]>(['a']);
        return { selected };
      },
      template: `
        <PlCheckboxGroup
          v-model="selected"
          name="fruits"
          orientation="vertical"
          variant="success"
          size="large"
          :block="true"
        >
          <PlCheckbox value="a">苹果</PlCheckbox>
          <PlCheckbox value="b" variant="destructive" size="small">香蕉</PlCheckbox>
          <PlCheckbox value="c" :disabled="true">橙子</PlCheckbox>
        </PlCheckboxGroup>
      `,
    });

    const wrapper = mount(Host);
    const group = wrapper.find('.pl-checkbox-group');
    expect(group.attributes('role')).toBe('group');
    expect(group.classes()).toContain('pl-checkbox-group--vertical');
    expect(group.classes()).toContain('pl-checkbox-group--block');

    const items = wrapper.findAllComponents(PlCheckbox);
    expect(items[0].classes()).toContain('pl-checkbox--checked');
    expect(items[0].classes()).toContain('pl-checkbox--success');
    expect(items[0].classes()).toContain('pl-checkbox--large');
    expect(items[0].classes()).toContain('pl-checkbox--block');
    expect(items[0].find('input').attributes('name')).toBe('fruits');

    expect(items[1].classes()).toContain('pl-checkbox--destructive');
    expect(items[1].classes()).toContain('pl-checkbox--small');

    await items[1].find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['a', 'b']);

    await items[2].find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['a', 'b']);
  });

  it('enforces min and max selection bounds and supports select-all with indeterminate', async () => {
    const Host = defineComponent({
      components: { PlCheckbox, PlCheckboxGroup },
      setup() {
        const allOptions: CheckboxValue[] = ['read', 'write', 'delete'];
        const selected = ref<CheckboxValue[]>(['read']);
        const isAllChecked = computed(() => selected.value.length === allOptions.length);
        const isIndeterminate = computed(
          () => selected.value.length > 0 && selected.value.length < allOptions.length,
        );
        const onCheckAll = (val: CheckboxValue) => {
          selected.value = val ? [...allOptions] : [];
        };
        return { selected, isAllChecked, isIndeterminate, onCheckAll };
      },
      template: `
        <div>
          <PlCheckbox
            class="select-all"
            :model-value="isAllChecked"
            :indeterminate="isIndeterminate"
            @update:model-value="onCheckAll"
          >
            全选
          </PlCheckbox>
          <PlCheckboxGroup v-model="selected" :min="1" :max="2">
            <PlCheckbox value="read">读取</PlCheckbox>
            <PlCheckbox value="write">写入</PlCheckbox>
            <PlCheckbox value="delete">删除</PlCheckbox>
          </PlCheckboxGroup>
        </div>
      `,
    });

    const wrapper = mount(Host);
    const selectAll = wrapper.find('.select-all');
    expect(selectAll.classes()).toContain('pl-checkbox--indeterminate');

    const groupItems = wrapper.find('.pl-checkbox-group').findAllComponents(PlCheckbox);
    // min=1 with only 'read' checked -> 'read' is limit-disabled
    expect(groupItems[0].classes()).toContain('pl-checkbox--disabled');
    await groupItems[0].find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['read']);

    // Check 'write' -> count hits max=2 -> 'delete' becomes limit-disabled
    await groupItems[1].find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['read', 'write']);
    expect(groupItems[2].classes()).toContain('pl-checkbox--disabled');
    expect(groupItems[0].classes()).not.toContain('pl-checkbox--disabled');

    // Click select-all -> checks all 3
    await selectAll.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['read', 'write', 'delete']);
    expect(selectAll.classes()).not.toContain('pl-checkbox--indeterminate');
    expect(selectAll.classes()).toContain('pl-checkbox--checked');
  });
});
