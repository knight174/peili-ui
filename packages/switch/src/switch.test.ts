/* eslint-disable vue/one-component-per-file */
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import PlSwitch from './switch.vue';
import PlSwitchGroup from './switch-group.vue';
import type { SwitchSize, SwitchStatus, SwitchValue, SwitchVariant } from './props';

function flushPromises() {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

describe('PlSwitch', () => {
  it('renders native checkbox with switch attribute and role="switch" by default', () => {
    const wrapper = mount(PlSwitch);
    expect(wrapper.classes()).toContain('pl-switch');
    expect(wrapper.classes()).toContain('pl-switch--default');
    expect(wrapper.classes()).not.toContain('pl-switch--checked');
    expect(wrapper.classes()).not.toContain('pl-switch--disabled');
    expect(wrapper.classes()).not.toContain('pl-switch--loading');

    const input = wrapper.find('input[type="checkbox"]');
    expect(input.exists()).toBe(true);
    expect(input.attributes('switch')).toBe('');
    expect(input.attributes('role')).toBe('switch');
    expect(input.attributes('aria-checked')).toBe('false');
    expect((input.element as HTMLInputElement).checked).toBe(false);
  });

  it('supports controlled v-model toggling via click on root or input', async () => {
    const Host = defineComponent({
      components: { PlSwitch },
      setup() {
        const checked = ref(false);
        const changes: SwitchValue[] = [];
        const onChange = (val: SwitchValue) => changes.push(val);
        return { checked, changes, onChange };
      },
      template: '<PlSwitch v-model="checked" @change="onChange">开启通知</PlSwitch>',
    });

    const wrapper = mount(Host);
    const root = wrapper.find('.pl-switch');
    const input = wrapper.find('input[type="checkbox"]');

    expect(input.attributes('aria-checked')).toBe('false');

    await root.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(wrapper.vm.checked).toBe(true);
    expect(wrapper.vm.changes).toEqual([true]);
    expect(root.classes()).toContain('pl-switch--checked');
    expect(input.attributes('aria-checked')).toBe('true');

    await root.find('.pl-switch__label').trigger('click');
    await nextTick();
    expect(wrapper.vm.checked).toBe(false);
    expect(wrapper.vm.changes).toEqual([true, false]);
    expect(root.classes()).not.toContain('pl-switch--checked');
  });

  it('keeps native checked state synced when parent refuses controlled update', async () => {
    const wrapper = mount(PlSwitch, {
      props: { modelValue: false },
    });
    const input = wrapper.find('input[type="checkbox"]');

    await wrapper.find('.pl-switch__track').trigger('click');
    await nextTick();

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    expect((input.element as HTMLInputElement).checked).toBe(false);
    expect(input.attributes('aria-checked')).toBe('false');
  });

  it('supports uncontrolled mode with defaultChecked', async () => {
    const wrapper = mount(PlSwitch, {
      props: { defaultChecked: true },
    });
    const input = wrapper.find('input[type="checkbox"]');

    expect(wrapper.classes()).toContain('pl-switch--checked');
    expect(input.attributes('aria-checked')).toBe('true');

    await wrapper.find('.pl-switch__track').trigger('click');
    await nextTick();

    expect(wrapper.classes()).not.toContain('pl-switch--checked');
    expect(input.attributes('aria-checked')).toBe('false');
    expect(wrapper.emitted('change')?.[0]).toEqual([false]);
  });

  it('supports custom checkedValue and uncheckedValue', async () => {
    const Host = defineComponent({
      components: { PlSwitch },
      setup() {
        const mode = ref<SwitchValue>('off');
        return { mode };
      },
      template: '<PlSwitch v-model="mode" checked-value="on" unchecked-value="off" />',
    });

    const wrapper = mount(Host);
    const input = wrapper.find('input[type="checkbox"]');

    expect(input.attributes('value')).toBe('on');
    expect(input.attributes('aria-checked')).toBe('false');

    await wrapper.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(wrapper.vm.mode).toBe('on');
    expect(input.attributes('aria-checked')).toBe('true');

    await wrapper.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(wrapper.vm.mode).toBe('off');
  });

  it('applies variant classes', () => {
    const variants: SwitchVariant[] = ['default', 'success', 'warning', 'destructive', 'outline'];
    variants.forEach((variant) => {
      const wrapper = mount(PlSwitch, { props: { variant } });
      expect(wrapper.classes()).toContain(`pl-switch--${variant}`);
    });
  });

  it('applies size modifier classes and omits default size class', () => {
    const sizes: SwitchSize[] = ['xs', 'small', 'large'];
    sizes.forEach((size) => {
      const wrapper = mount(PlSwitch, { props: { size } });
      expect(wrapper.classes()).toContain(`pl-switch--${size}`);
    });

    const defaultWrapper = mount(PlSwitch, { props: { size: 'default' } });
    expect(defaultWrapper.classes()).not.toContain('pl-switch--xs');
    expect(defaultWrapper.classes()).not.toContain('pl-switch--small');
    expect(defaultWrapper.classes()).not.toContain('pl-switch--large');
  });

  it('supports block layout and labelPlacement', () => {
    const wrapper = mount(PlSwitch, {
      props: { block: true, labelPlacement: 'start' },
      slots: { default: () => '深色模式' },
    });

    expect(wrapper.classes()).toContain('pl-switch--block');
    expect(wrapper.classes()).toContain('pl-switch--label-start');

    const children = Array.from(wrapper.element.children);
    const labelIndex = children.findIndex((el) => el.classList.contains('pl-switch__label'));
    const controlIndex = children.findIndex((el) => el.classList.contains('pl-switch__control'));
    expect(labelIndex).toBeGreaterThan(-1);
    expect(controlIndex).toBeGreaterThan(labelIndex);
  });

  it('renders checkedText, uncheckedText, prefix, suffix, thumb, and custom inner slots', () => {
    const textWrapper = mount(PlSwitch, {
      props: { checkedText: '开', uncheckedText: '关', modelValue: true },
    });
    expect(textWrapper.find('.pl-switch__inner-checked').text()).toBe('开');
    expect(textWrapper.find('.pl-switch__inner-unchecked').text()).toBe('关');

    const slotWrapper = mount(PlSwitch, {
      props: { modelValue: true },
      slots: {
        checked: () => 'ON',
        unchecked: () => 'OFF',
        prefix: () => '暗',
        suffix: () => '亮',
        thumb: ({ checked }: { checked: boolean }) => (checked ? '✓' : '×'),
      },
    });
    expect(slotWrapper.find('.pl-switch__inner-checked').text()).toBe('ON');
    expect(slotWrapper.find('.pl-switch__inner-unchecked').text()).toBe('OFF');
    expect(slotWrapper.find('.pl-switch__prefix').text()).toBe('暗');
    expect(slotWrapper.find('.pl-switch__suffix').text()).toBe('亮');
    expect(slotWrapper.find('.pl-switch__thumb').text()).toBe('✓');
  });

  it('blocks interaction when disabled', async () => {
    const wrapper = mount(PlSwitch, {
      props: { modelValue: false, disabled: true },
    });
    const input = wrapper.find('input[type="checkbox"]');

    expect(wrapper.classes()).toContain('pl-switch--disabled');
    expect(input.attributes('disabled')).toBeDefined();
    expect(input.attributes('aria-disabled')).toBe('true');

    await wrapper.find('.pl-switch__track').trigger('click');
    wrapper.vm.toggle();
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('blocks interaction while remaining focusable when readonly', async () => {
    const wrapper = mount(PlSwitch, {
      props: { modelValue: false, readonly: true },
    });
    const input = wrapper.find('input[type="checkbox"]');

    expect(wrapper.classes()).toContain('pl-switch--readonly');
    expect(input.attributes('disabled')).toBeUndefined();
    expect(input.attributes('aria-readonly')).toBe('true');

    await wrapper.find('.pl-switch__track').trigger('click');
    wrapper.vm.toggle();
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('shows loading spinner, sets aria-busy/aria-disabled, keeps focusable, and blocks toggle', async () => {
    const wrapper = mount(PlSwitch, {
      props: { modelValue: false, loading: true },
      slots: {
        thumb: () => 'THUMB',
      },
    });
    const input = wrapper.find('input[type="checkbox"]');

    expect(wrapper.classes()).toContain('pl-switch--loading');
    expect(input.attributes('disabled')).toBeUndefined();
    expect(input.attributes('aria-busy')).toBe('true');
    expect(input.attributes('aria-disabled')).toBe('true');
    expect(wrapper.find('.pl-switch__spinner').exists()).toBe(true);
    expect(wrapper.find('.pl-switch__thumb').text()).not.toContain('THUMB');

    await wrapper.find('.pl-switch__track').trigger('click');
    wrapper.vm.toggle();
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();

    const customLoadingWrapper = mount(PlSwitch, {
      props: { loading: true },
      slots: { loading: () => 'WAIT' },
    });
    expect(customLoadingWrapper.find('.pl-switch__loading').text()).toBe('WAIT');
  });

  it('supports synchronous beforeChange guard', async () => {
    const allow = vi.fn(() => true);
    const block = vi.fn(() => false);

    const allowedWrapper = mount(PlSwitch, {
      props: { defaultChecked: false, beforeChange: allow },
    });
    await allowedWrapper.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(allow).toHaveBeenCalledWith(true);
    expect(allowedWrapper.classes()).toContain('pl-switch--checked');

    const blockedWrapper = mount(PlSwitch, {
      props: { defaultChecked: false, beforeChange: block },
    });
    await blockedWrapper.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(block).toHaveBeenCalledWith(true);
    expect(blockedWrapper.classes()).not.toContain('pl-switch--checked');
    expect((blockedWrapper.find('input').element as HTMLInputElement).checked).toBe(false);
    expect(blockedWrapper.emitted('change')).toBeUndefined();
  });

  it('supports asynchronous beforeChange with automatic loading state', async () => {
    let resolveGuard!: (val: boolean) => void;
    const beforeChange = vi.fn(
      () => new Promise<boolean>((resolve) => {
        resolveGuard = resolve;
      }),
    );

    const wrapper = mount(PlSwitch, {
      props: { defaultChecked: false, beforeChange },
    });
    const input = wrapper.find('input[type="checkbox"]');

    await wrapper.find('.pl-switch__track').trigger('click');
    await nextTick();

    expect(wrapper.classes()).toContain('pl-switch--loading');
    expect(input.attributes('aria-busy')).toBe('true');
    expect(wrapper.classes()).not.toContain('pl-switch--checked');

    // Concurrent click while pending is ignored
    await wrapper.find('.pl-switch__track').trigger('click');
    expect(beforeChange).toHaveBeenCalledTimes(1);

    resolveGuard(true);
    await flushPromises();
    await nextTick();

    expect(wrapper.classes()).not.toContain('pl-switch--loading');
    expect(wrapper.classes()).toContain('pl-switch--checked');
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);

    // Rejected promise blocks state transition and clears loading
    const rejectWrapper = mount(PlSwitch, {
      props: {
        defaultChecked: false,
        beforeChange: () => Promise.reject(new Error('network error')),
      },
    });
    await rejectWrapper.find('.pl-switch__track').trigger('click');
    await flushPromises();
    await nextTick();

    expect(rejectWrapper.classes()).not.toContain('pl-switch--loading');
    expect(rejectWrapper.classes()).not.toContain('pl-switch--checked');
    expect(rejectWrapper.emitted('change')).toBeUndefined();
  });

  it('handles validation statuses without colliding with variant classes and syncs aria-invalid', () => {
    const statuses: SwitchStatus[] = ['error', 'warning', 'success'];
    statuses.forEach((status) => {
      const wrapper = mount(PlSwitch, { props: { status } });
      expect(wrapper.classes()).toContain(`pl-switch--status-${status}`);
      expect(wrapper.classes()).toContain('pl-switch--default');
    });

    const errWrapper = mount(PlSwitch, { props: { status: 'error' } });
    expect(errWrapper.find('input').attributes('aria-invalid')).toBe('true');
  });

  it('tracks native required constraint lifecycle and form reset', async () => {
    const Host = defineComponent({
      components: { PlSwitch },
      template: '<form><PlSwitch name="agree" required>同意协议</PlSwitch></form>',
    });

    const wrapper = mount(Host);
    const switchEl = wrapper.find('.pl-switch');
    const input = wrapper.find('input[type="checkbox"]');

    expect(input.attributes('aria-invalid')).toBe('false');
    expect(switchEl.classes()).not.toContain('pl-switch--status-error');

    await input.trigger('invalid');
    await nextTick();
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(switchEl.classes()).toContain('pl-switch--status-error');

    await switchEl.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(input.attributes('aria-invalid')).toBe('false');
    expect(switchEl.classes()).not.toContain('pl-switch--status-error');

    wrapper.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(switchEl.classes()).not.toContain('pl-switch--checked');
    expect(input.attributes('aria-invalid')).toBe('false');
  });

  it('links default slot via aria-labelledby and forwards attrs to input', () => {
    const wrapper = mount(PlSwitch, {
      attrs: {
        id: 'notify-switch',
        name: 'notify',
        class: 'custom-root',
        style: 'margin-top: 8px;',
        'aria-describedby': 'notify-hint',
      },
      slots: { default: () => '接收推送' },
    });

    expect(wrapper.classes()).toContain('custom-root');
    expect(wrapper.attributes('style')).toContain('margin-top: 8px');

    const input = wrapper.find('input[type="checkbox"]');
    const label = wrapper.find('.pl-switch__label');
    expect(input.attributes('id')).toBe('notify-switch');
    expect(input.attributes('name')).toBe('notify');
    expect(input.attributes('aria-describedby')).toBe('notify-hint');
    expect(input.attributes('aria-labelledby')).toBe(label.attributes('id'));

    const explicitAriaWrapper = mount(PlSwitch, {
      attrs: { 'aria-label': '自定义名称' },
      slots: { default: () => '展示文本' },
    });
    expect(explicitAriaWrapper.find('input').attributes('aria-label')).toBe('自定义名称');
    expect(explicitAriaWrapper.find('input').attributes('aria-labelledby')).toBeUndefined();
  });

  it('does not hijack clicks on nested interactive elements inside default slot', async () => {
    const linkClick = vi.fn();
    const wrapper = mount(PlSwitch, {
      props: { defaultChecked: false },
      slots: {
        default: () => h('a', { class: 'terms-link', href: '#terms' }, '服务条款'),
      },
    });
    const link = wrapper.find('a.terms-link');
    link.element.addEventListener('click', (e) => {
      e.preventDefault();
      linkClick();
    });

    await link.trigger('click');
    await nextTick();

    expect(linkClick).toHaveBeenCalledTimes(1);
    expect(wrapper.classes()).not.toContain('pl-switch--checked');
  });

  it('does not double-toggle when wrapped inside an outer <label>', async () => {
    const Host = defineComponent({
      components: { PlSwitch },
      setup() {
        const checked = ref(false);
        return { checked };
      },
      template: '<label class="outer">启用功能 <PlSwitch v-model="checked" /></label>',
    });

    const wrapper = mount(Host, { attachTo: document.body });
    await wrapper.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(wrapper.vm.checked).toBe(true);
    wrapper.unmount();
  });

  it('participates in native FormData submission', async () => {
    const Host = defineComponent({
      components: { PlSwitch },
      template: `
        <form>
          <PlSwitch name="alerts" :default-checked="true" />
          <PlSwitch name="marketing" :default-checked="false" />
          <PlSwitch name="theme" checked-value="dark" unchecked-value="light" :default-checked="true" />
        </form>
      `,
    });

    const wrapper = mount(Host);
    const formData = new FormData(wrapper.find('form').element);
    expect(formData.get('alerts')).toBe('on');
    expect(formData.get('marketing')).toBeNull();
    expect(formData.get('theme')).toBe('dark');
  });

  it('handles direct native input change events and external <label for>', async () => {
    const Host = defineComponent({
      components: { PlSwitch },
      setup() {
        const checked = ref(false);
        return { checked };
      },
      template: `
        <div>
          <label class="ext-label" for="ext-sw">外部标签</label>
          <PlSwitch id="ext-sw" v-model="checked" />
        </div>
      `,
    });

    const wrapper = mount(Host, { attachTo: document.body });
    const input = wrapper.find('input[type="checkbox"]');

    await wrapper.find('.ext-label').trigger('click');
    await nextTick();
    expect(wrapper.vm.checked).toBe(true);
    expect(input.attributes('aria-checked')).toBe('true');

    // Direct native change event while loading is reverted
    const loadingWrapper = mount(PlSwitch, {
      props: { modelValue: false, loading: true },
    });
    const loadingInput = loadingWrapper.find('input[type="checkbox"]');
    (loadingInput.element as HTMLInputElement).checked = true;
    await loadingInput.trigger('change');
    await nextTick();
    expect((loadingInput.element as HTMLInputElement).checked).toBe(false);
    expect(loadingWrapper.emitted('change')).toBeUndefined();

    wrapper.unmount();
  });

  it('exposes focus, blur, and toggle methods', async () => {
    const wrapper = mount(PlSwitch, {
      props: { defaultChecked: false },
      attachTo: document.body,
    });
    const inputEl = wrapper.find('input').element as HTMLInputElement;

    wrapper.vm.focus();
    expect(document.activeElement).toBe(inputEl);

    wrapper.vm.blur();
    expect(document.activeElement).not.toBe(inputEl);

    wrapper.vm.toggle();
    await nextTick();
    expect(wrapper.classes()).toContain('pl-switch--checked');

    wrapper.unmount();
  });
});

describe('PlSwitchGroup', () => {
  it('propagates shared props to children while allowing child overrides', () => {
    const Host = defineComponent({
      components: { PlSwitchGroup, PlSwitch },
      template: `
        <PlSwitchGroup
          orientation="vertical"
          variant="success"
          size="small"
          status="warning"
          label-placement="start"
          block
          disabled
        >
          <PlSwitch class="inherited">继承项</PlSwitch>
          <PlSwitch
            class="overridden"
            variant="destructive"
            size="large"
            status="default"
            label-placement="end"
            :block="false"
            :disabled="false"
          >覆盖项</PlSwitch>
        </PlSwitchGroup>
      `,
    });

    const wrapper = mount(Host);
    const group = wrapper.find('.pl-switch-group');
    expect(group.attributes('role')).toBe('group');
    expect(group.classes()).toContain('pl-switch-group--vertical');
    expect(group.classes()).toContain('pl-switch-group--block');

    const inherited = wrapper.find('.inherited');
    expect(inherited.classes()).toContain('pl-switch--success');
    expect(inherited.classes()).toContain('pl-switch--small');
    expect(inherited.classes()).toContain('pl-switch--status-warning');
    expect(inherited.classes()).toContain('pl-switch--label-start');
    expect(inherited.classes()).toContain('pl-switch--block');
    expect(inherited.classes()).toContain('pl-switch--disabled');

    const overridden = wrapper.find('.overridden');
    expect(overridden.classes()).toContain('pl-switch--destructive');
    expect(overridden.classes()).toContain('pl-switch--large');
    expect(overridden.classes()).not.toContain('pl-switch--status-warning');
    expect(overridden.classes()).not.toContain('pl-switch--label-start');
    expect(overridden.classes()).not.toContain('pl-switch--block');
    expect(overridden.classes()).not.toContain('pl-switch--disabled');
  });

  it('supports group array v-model binding with child value prop', async () => {
    const Host = defineComponent({
      components: { PlSwitchGroup, PlSwitch },
      setup() {
        const enabled = ref<SwitchValue[]>(['wifi']);
        const history: SwitchValue[][] = [];
        const onChange = (vals: SwitchValue[]) => history.push([...vals]);
        return { enabled, history, onChange };
      },
      template: `
        <PlSwitchGroup v-model="enabled" @change="onChange">
          <PlSwitch class="sw-wifi" value="wifi">Wi-Fi</PlSwitch>
          <PlSwitch class="sw-bt" value="bluetooth">蓝牙</PlSwitch>
        </PlSwitchGroup>
      `,
    });

    const wrapper = mount(Host);
    const wifi = wrapper.find('.sw-wifi');
    const bt = wrapper.find('.sw-bt');

    expect(wifi.classes()).toContain('pl-switch--checked');
    expect(bt.classes()).not.toContain('pl-switch--checked');

    await bt.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(wrapper.vm.enabled).toEqual(['wifi', 'bluetooth']);
    expect(bt.classes()).toContain('pl-switch--checked');

    await wifi.find('.pl-switch__track').trigger('click');
    await nextTick();
    expect(wrapper.vm.enabled).toEqual(['bluetooth']);
    expect(wifi.classes()).not.toContain('pl-switch--checked');
    expect(wrapper.vm.history).toEqual([['wifi', 'bluetooth'], ['bluetooth']]);
  });
});
