import { ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import PlInput from './input.vue';
import PlInputGroup from './input-group.vue';
import PlInputAddon from './input-addon.vue';
import type { InputSize, InputStatus, InputVariant } from './props';

describe('PlInput', () => {
  it('renders native input with defaults', () => {
    const wrapper = mount(PlInput, {
      props: { placeholder: '请输入用户名' },
    });

    expect(wrapper.classes()).toContain('pl-input');
    expect(wrapper.classes()).toContain('pl-input--outline');
    expect(wrapper.classes()).toContain('pl-input--block');
    expect(wrapper.classes()).not.toContain('pl-input--default');

    const input = wrapper.find('input.pl-input__inner');
    expect(input.exists()).toBe(true);
    expect(input.attributes('type')).toBe('text');
    expect(input.attributes('placeholder')).toBe('请输入用户名');
    expect(input.attributes('disabled')).toBeUndefined();
    expect(input.attributes('readonly')).toBeUndefined();
    expect(input.attributes('aria-invalid')).toBeUndefined();
    expect(input.attributes('aria-busy')).toBeUndefined();
  });

  it.each<InputVariant>(['outline', 'filled', 'ghost'])(
    'applies variant class for %s',
    (variant) => {
      const wrapper = mount(PlInput, { props: { variant } });
      expect(wrapper.classes()).toContain(`pl-input--${variant}`);
    },
  );

  it.each<Exclude<InputSize, 'default'>>(['xs', 'small', 'large'])(
    'applies size class for %s',
    (size) => {
      const wrapper = mount(PlInput, { props: { size } });
      expect(wrapper.classes()).toContain(`pl-input--${size}`);
    },
  );

  it('does not add extra size class for default size', () => {
    const wrapper = mount(PlInput, { props: { size: 'default' } });
    expect(wrapper.classes()).not.toContain('pl-input--default');
  });

  it.each<Exclude<InputStatus, 'default'>>(['error', 'warning', 'success'])(
    'applies status class for %s',
    (status) => {
      const wrapper = mount(PlInput, { props: { status } });
      expect(wrapper.classes()).toContain(`pl-input--${status}`);
      const input = wrapper.find('input');
      if (status === 'error') {
        expect(input.attributes('aria-invalid')).toBe('true');
      } else {
        expect(input.attributes('aria-invalid')).toBeUndefined();
      }
    },
  );

  it('supports inline layout when block is false', () => {
    const wrapper = mount(PlInput, { props: { block: false } });
    expect(wrapper.classes()).not.toContain('pl-input--block');
  });

  it('forwards class/style to wrapper and native attrs to inner input', () => {
    const wrapper = mount(PlInput, {
      attrs: {
        id: 'user-email',
        name: 'email',
        autocomplete: 'email',
        inputmode: 'email',
        enterkeyhint: 'next',
        'aria-describedby': 'email-help',
        class: 'custom-wrapper',
        style: 'max-width: 240px',
      },
    });

    expect(wrapper.classes()).toContain('custom-wrapper');
    expect(wrapper.attributes('style')).toContain('max-width: 240px');
    expect(wrapper.attributes('id')).toBeUndefined();

    const input = wrapper.find('input');
    expect(input.attributes('id')).toBe('user-email');
    expect(input.attributes('name')).toBe('email');
    expect(input.attributes('autocomplete')).toBe('email');
    expect(input.attributes('inputmode')).toBe('email');
    expect(input.attributes('enterkeyhint')).toBe('next');
    expect(input.attributes('aria-describedby')).toBe('email-help');
  });

  it('preserves explicit aria-invalid and aria-busy attributes', () => {
    const wrapper = mount(PlInput, {
      props: { status: 'default', loading: false },
      attrs: { 'aria-invalid': 'true', 'aria-busy': 'true' },
    });

    const input = wrapper.find('input');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(input.attributes('aria-busy')).toBe('true');
  });

  it('emits update:modelValue, input, change, focus, and blur events', async () => {
    const wrapper = mount(PlInput, { props: { modelValue: '' } });
    const input = wrapper.find('input');

    await input.trigger('focus');
    expect(wrapper.emitted('focus')).toHaveLength(1);

    await input.setValue('peili');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['peili']);
    expect(wrapper.emitted('input')?.[0]).toEqual(['peili']);

    await input.trigger('change');
    expect(wrapper.emitted('change')?.[0]).toEqual(['peili']);

    await input.trigger('blur');
    expect(wrapper.emitted('blur')).toHaveLength(1);
  });

  it('defers input updates during IME composition and flushes on compositionend', async () => {
    const wrapper = mount(PlInput, { props: { modelValue: '' } });
    const input = wrapper.find('input');
    const el = input.element as HTMLInputElement;

    await input.trigger('compositionstart');
    el.value = 'ni';
    await input.trigger('input');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    el.value = '你';
    await input.trigger('compositionend');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['你']);
    expect(wrapper.emitted('input')?.[0]).toEqual(['你']);
  });

  it('emits enter safely and suppresses Enter during IME composition or keyCode 229', async () => {
    const wrapper = mount(PlInput, { props: { modelValue: 'hello' } });
    const input = wrapper.find('input');

    await input.trigger('keydown', { key: 'Enter', isComposing: true });
    expect(wrapper.emitted('enter')).toBeUndefined();

    await input.trigger('keydown', { key: 'Enter', keyCode: 229 });
    expect(wrapper.emitted('enter')).toBeUndefined();

    await input.trigger('compositionstart');
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('enter')).toBeUndefined();
    await input.trigger('compositionend');

    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('enter')).toHaveLength(1);
  });

  it('supports clearable button with keyboard focusability, aria-label, and refocus', async () => {
    const wrapper = mount(PlInput, {
      attachTo: document.body,
      props: { modelValue: 'hello', clearable: true },
    });

    const clearBtn = wrapper.find('button.pl-input__clear');
    expect(clearBtn.exists()).toBe(true);
    expect(clearBtn.attributes('type')).toBe('button');
    expect(clearBtn.attributes('tabindex')).toBeUndefined();
    expect(clearBtn.attributes('aria-label')).toBe('清空内容');

    await clearBtn.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
    expect(wrapper.emitted('input')?.[0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toHaveLength(1);
    expect(document.activeElement).toBe(wrapper.find('input').element);

    await wrapper.setProps({ modelValue: '' });
    expect(wrapper.find('button.pl-input__clear').exists()).toBe(false);

    wrapper.unmount();
  });

  it('hides clear button when disabled, readonly, or loading', () => {
    const disabledWrapper = mount(PlInput, {
      props: { modelValue: 'abc', clearable: true, disabled: true },
    });
    expect(disabledWrapper.find('.pl-input__clear').exists()).toBe(false);

    const readonlyWrapper = mount(PlInput, {
      props: { modelValue: 'abc', clearable: true, readonly: true },
    });
    expect(readonlyWrapper.find('.pl-input__clear').exists()).toBe(false);

    const loadingWrapper = mount(PlInput, {
      props: { modelValue: 'abc', clearable: true, loading: true },
    });
    expect(loadingWrapper.find('.pl-input__clear').exists()).toBe(false);
  });

  it('renders loading spinner, sets aria-busy, keeps focusable, and blocks enter', async () => {
    const wrapper = mount(PlInput, {
      attachTo: document.body,
      props: { modelValue: 'query', loading: true },
    });

    const input = wrapper.find('input');
    expect(wrapper.classes()).toContain('pl-input--loading');
    expect(input.attributes('disabled')).toBeUndefined();
    expect(input.attributes('aria-busy')).toBe('true');
    expect(wrapper.find('.pl-input__loading').attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('.pl-input__spinner').exists()).toBe(true);

    wrapper.vm.focus();
    expect(document.activeElement).toBe(input.element);

    const preventDefault = vi.fn();
    await input.trigger('keydown', { key: 'Enter', preventDefault });
    expect(wrapper.emitted('enter')).toBeUndefined();

    wrapper.unmount();
  });

  it('supports custom loading, prefix, and suffix slots', () => {
    const wrapper = mount(PlInput, {
      props: { loading: true },
      slots: {
        prefix: '<span class="custom-prefix">P</span>',
        suffix: '<span class="custom-suffix">S</span>',
        loading: '<span class="custom-loader">L</span>',
      },
    });

    expect(wrapper.find('.custom-prefix').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
    expect(wrapper.find('.custom-loader').exists()).toBe(true);
    expect(wrapper.find('.pl-input__spinner').exists()).toBe(false);
  });

  it('toggles password visibility with aria-pressed and accessible label', async () => {
    const wrapper = mount(PlInput, {
      props: { type: 'password', showPassword: true, modelValue: 'secret' },
    });

    const input = wrapper.find('input');
    const toggle = wrapper.find('button.pl-input__password-toggle');
    expect(input.attributes('type')).toBe('password');
    expect(toggle.exists()).toBe(true);
    expect(toggle.attributes('type')).toBe('button');
    expect(toggle.attributes('aria-pressed')).toBe('false');
    expect(toggle.attributes('aria-label')).toBe('显示密码');

    await toggle.trigger('click');
    expect(input.attributes('type')).toBe('text');
    expect(toggle.attributes('aria-pressed')).toBe('true');
    expect(toggle.attributes('aria-label')).toBe('隐藏密码');

    await toggle.trigger('click');
    expect(input.attributes('type')).toBe('password');
    expect(toggle.attributes('aria-pressed')).toBe('false');
  });

  it('displays character count with and without maxlength', async () => {
    const wrapper = mount(PlInput, {
      props: { modelValue: 'hello', showCount: true },
    });

    expect(wrapper.find('.pl-input__count').text()).toBe('5');
    expect(wrapper.find('.pl-input__count').attributes('aria-live')).toBe('off');

    await wrapper.setProps({ maxlength: 10 });
    expect(wrapper.find('.pl-input__count').text()).toBe('5 / 10');
    expect(wrapper.find('.pl-input__count').classes()).not.toContain('pl-input__count--over');

    await wrapper.setProps({ modelValue: '12345678901' });
    expect(wrapper.find('.pl-input__count').text()).toBe('11 / 10');
    expect(wrapper.find('.pl-input__count').classes()).toContain('pl-input__count--over');
  });

  it('syncs aria-invalid with native constraint validity after interaction or submit', async () => {
    const wrapper = mount({
      components: { PlInput },
      setup() {
        const email = ref('');
        return { email };
      },
      template: '<form><PlInput v-model="email" type="email" required /></form>',
    });

    const inputWrap = wrapper.find('.pl-input');
    const input = wrapper.find('input');

    // Starts at aria-invalid="false" before user interaction
    expect(input.attributes('aria-invalid')).toBe('false');
    expect(inputWrap.classes()).not.toContain('pl-input--error');

    // Tabbing through without editing does not trigger premature error
    await input.trigger('blur');
    expect(input.attributes('aria-invalid')).toBe('false');

    // Entering invalid email and blurring marks invalid
    await input.setValue('not-an-email');
    await input.trigger('blur');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(inputWrap.classes()).toContain('pl-input--error');

    // Fixing value while typing clears invalid state immediately
    await input.setValue('user@example.com');
    expect(input.attributes('aria-invalid')).toBe('false');
    expect(inputWrap.classes()).not.toContain('pl-input--error');

    // Native invalid event (e.g., failed submit) marks invalid, form reset clears it
    await input.trigger('invalid');
    expect(input.attributes('aria-invalid')).toBe('true');
    await wrapper.find('form').trigger('reset');
    expect(input.attributes('aria-invalid')).toBe('false');
  });

  it('exposes focus, blur, select, and clear methods', () => {
    const wrapper = mount(PlInput, {
      attachTo: document.body,
      props: { modelValue: 'select me' },
    });
    const inputEl = wrapper.find('input').element as HTMLInputElement;
    const selectSpy = vi.spyOn(inputEl, 'select');

    wrapper.vm.focus();
    expect(document.activeElement).toBe(inputEl);

    wrapper.vm.select();
    expect(selectSpy).toHaveBeenCalledTimes(1);

    wrapper.vm.clear();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toHaveLength(1);

    wrapper.vm.blur();
    expect(document.activeElement).not.toBe(inputEl);

    wrapper.unmount();
  });

  it('focuses inner input when clicking wrapper non-interactive area', async () => {
    const wrapper = mount(PlInput, {
      attachTo: document.body,
      slots: { prefix: '<span class="prefix-text">https://</span>' },
    });

    await wrapper.find('.prefix-text').trigger('mousedown');
    expect(document.activeElement).toBe(wrapper.find('input').element);

    wrapper.unmount();
  });
});

describe('PlInputGroup & PlInputAddon', () => {
  it('renders role="group" with horizontal orientation by default', () => {
    const wrapper = mount({
      components: { PlInput, PlInputGroup, PlInputAddon },
      template: `
        <PlInputGroup aria-label="域名输入">
          <PlInputAddon>https://</PlInputAddon>
          <PlInput placeholder="example" />
          <PlInputAddon>.dev</PlInputAddon>
        </PlInputGroup>
      `,
    });

    const group = wrapper.find('.pl-input-group');
    expect(group.attributes('role')).toBe('group');
    expect(group.attributes('aria-label')).toBe('域名输入');
    expect(group.classes()).toContain('pl-input-group--horizontal');
    expect(wrapper.findAll('.pl-input-addon')).toHaveLength(2);
    expect(wrapper.find('input').exists()).toBe(true);
  });

  it('supports vertical orientation and block modifier', () => {
    const wrapper = mount({
      components: { PlInput, PlInputGroup },
      template: `
        <PlInputGroup orientation="vertical" block>
          <PlInput placeholder="第一行" />
          <PlInput placeholder="第二行" />
        </PlInputGroup>
      `,
    });

    const group = wrapper.find('.pl-input-group');
    expect(group.classes()).toContain('pl-input-group--vertical');
    expect(group.classes()).toContain('pl-input-group--block');
  });

  it('propagates variant, size, status, disabled, and readonly to children while allowing child overrides', () => {
    const wrapper = mount({
      components: { PlInput, PlInputGroup, PlInputAddon },
      template: `
        <PlInputGroup variant="filled" size="small" status="warning" disabled readonly>
          <PlInputAddon class="addon-inherited">前</PlInputAddon>
          <PlInput class="input-inherited" />
          <PlInput
            class="input-override"
            variant="outline"
            size="large"
            status="success"
            :disabled="false"
            :readonly="false"
          />
        </PlInputGroup>
      `,
    });

    const addon = wrapper.find('.addon-inherited');
    expect(addon.classes()).toContain('pl-input-addon--filled');
    expect(addon.classes()).toContain('pl-input-addon--small');
    expect(addon.classes()).toContain('pl-input-addon--disabled');

    const inherited = wrapper.find('.input-inherited');
    expect(inherited.classes()).toContain('pl-input--filled');
    expect(inherited.classes()).toContain('pl-input--small');
    expect(inherited.classes()).toContain('pl-input--warning');
    expect(inherited.classes()).toContain('pl-input--disabled');
    expect(inherited.classes()).toContain('pl-input--readonly');
    expect(inherited.find('input').attributes('disabled')).toBeDefined();
    expect(inherited.find('input').attributes('readonly')).toBeDefined();

    const override = wrapper.find('.input-override');
    expect(override.classes()).toContain('pl-input--outline');
    expect(override.classes()).toContain('pl-input--large');
    expect(override.classes()).toContain('pl-input--success');
    expect(override.classes()).not.toContain('pl-input--disabled');
    expect(override.classes()).not.toContain('pl-input--readonly');
    expect(override.find('input').attributes('disabled')).toBeUndefined();
    expect(override.find('input').attributes('readonly')).toBeUndefined();
  });

  it('reactively updates child inputs when group props change', async () => {
    const size = ref<InputSize>('small');
    const status = ref<InputStatus>('default');
    const disabled = ref(false);

    const wrapper = mount({
      components: { PlInput, PlInputGroup },
      setup() {
        return { size, status, disabled };
      },
      template: `
        <PlInputGroup :size="size" :status="status" :disabled="disabled">
          <PlInput />
        </PlInputGroup>
      `,
    });

    const inputWrap = wrapper.find('.pl-input');
    expect(inputWrap.classes()).toContain('pl-input--small');
    expect(inputWrap.classes()).not.toContain('pl-input--error');
    expect(inputWrap.find('input').attributes('disabled')).toBeUndefined();

    size.value = 'large';
    status.value = 'error';
    disabled.value = true;
    await wrapper.vm.$nextTick();

    expect(inputWrap.classes()).toContain('pl-input--large');
    expect(inputWrap.classes()).toContain('pl-input--error');
    expect(inputWrap.find('input').attributes('disabled')).toBeDefined();
    expect(inputWrap.find('input').attributes('aria-invalid')).toBe('true');
  });
});
