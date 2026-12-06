/* eslint-disable vue/one-component-per-file */
import { describe, expect, it } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import PlTextarea from './textarea.vue';
import type { TextareaSize, TextareaStatus, TextareaVariant } from './props';

describe('PlTextarea', () => {
  it('renders native textarea with default classes, rows, and vertical resize', () => {
    const wrapper = mount(PlTextarea, {
      props: { placeholder: '请输入备注' },
    });
    expect(wrapper.classes()).toContain('pl-textarea');
    expect(wrapper.classes()).toContain('pl-textarea--outline');
    expect(wrapper.classes()).toContain('pl-textarea--block');

    const textarea = wrapper.find('textarea');
    expect(textarea.exists()).toBe(true);
    expect(textarea.attributes('rows')).toBe('3');
    expect(textarea.attributes('placeholder')).toBe('请输入备注');

    const field = wrapper.find('.pl-textarea__field');
    expect(field.attributes('style')).toContain('--pl-textarea-resize: vertical');
  });

  it('supports controlled v-model, input, change, and IME composition buffering', async () => {
    const Host = defineComponent({
      components: { PlTextarea },
      setup() {
        const text = ref('');
        const changes: string[] = [];
        const onChange = (v: string) => changes.push(v);
        return { text, changes, onChange };
      },
      template: '<PlTextarea v-model="text" @change="onChange" />',
    });

    const wrapper = mount(Host);
    const textarea = wrapper.find('textarea');

    await textarea.trigger('compositionstart');
    (textarea.element as HTMLTextAreaElement).value = 'ni';
    await textarea.trigger('input');
    expect(wrapper.vm.text).toBe('');

    (textarea.element as HTMLTextAreaElement).value = '你好';
    await textarea.trigger('compositionend');
    await nextTick();
    expect(wrapper.vm.text).toBe('你好');

    await textarea.trigger('change');
    expect(wrapper.vm.changes).toEqual(['你好']);
  });

  it('renders variants, sizes, and slots', () => {
    const variants: TextareaVariant[] = ['outline', 'filled', 'ghost'];
    variants.forEach((variant) => {
      const w = mount(PlTextarea, { props: { variant } });
      expect(w.classes()).toContain(`pl-textarea--${variant}`);
    });

    const sizes: TextareaSize[] = ['xs', 'small', 'large'];
    sizes.forEach((size) => {
      const w = mount(PlTextarea, { props: { size } });
      expect(w.classes()).toContain(`pl-textarea--${size}`);
    });

    const w = mount(PlTextarea, {
      props: { block: false },
      attrs: { id: 'bio', name: 'bio', 'aria-describedby': 'bio-help' },
      slots: {
        prefix: () => h('span', { class: 'ta-prefix' }, 'Markdown'),
        suffix: () => h('button', { type: 'button', class: 'ta-send' }, '发送'),
      },
    });
    expect(w.classes()).not.toContain('pl-textarea--block');
    expect(w.find('.ta-prefix').exists()).toBe(true);
    expect(w.find('.ta-send').exists()).toBe(true);
    expect(w.find('textarea').attributes('id')).toBe('bio');
    expect(w.find('textarea').attributes('name')).toBe('bio');
    expect(w.find('textarea').attributes('aria-describedby')).toBe('bio-help');
  });

  it('configures autosize CSS custom properties, replicated value fallback, and resize', () => {
    const wrapper = mount(PlTextarea, {
      props: {
        modelValue: '第一行\n第二行',
        autosize: { minRows: 2, maxRows: 6 },
      },
    });
    expect(wrapper.classes()).toContain('pl-textarea--autosize');
    expect(wrapper.classes()).toContain('pl-textarea--has-max-rows');

    const field = wrapper.find('.pl-textarea__field');
    expect(field.attributes('data-replicated-value')).toBe('第一行\n第二行');
    expect(field.attributes('style')).toContain('--pl-textarea-min-rows: 2');
    expect(field.attributes('style')).toContain('--pl-textarea-max-rows: 6');
    expect(field.attributes('style')).toContain('--pl-textarea-resize: none');
  });

  it('supports clearable, showCount with maxlength, and over-limit indicator', async () => {
    const Host = defineComponent({
      components: { PlTextarea },
      setup() {
        const text = ref('hello world');
        const cleared = ref(false);
        return { text, cleared };
      },
      template: `
        <PlTextarea
          v-model="text"
          clearable
          clear-label="清空描述"
          show-count
          :maxlength="10"
          @clear="cleared = true"
        />
      `,
    });

    const wrapper = mount(Host);
    const count = wrapper.find('.pl-textarea__count');
    expect(count.text()).toBe('11 / 10');
    expect(count.classes()).toContain('pl-textarea__count--over');

    const clearBtn = wrapper.find('.pl-textarea__clear');
    expect(clearBtn.exists()).toBe(true);
    expect(clearBtn.attributes('aria-label')).toBe('清空描述');

    await clearBtn.trigger('click');
    await nextTick();
    expect(wrapper.vm.text).toBe('');
    expect(wrapper.vm.cleared).toBe(true);
    expect(wrapper.find('.pl-textarea__clear').exists()).toBe(false);
  });

  it('supports disabled, readonly, loading, and blocks clearing/submitting when loading', async () => {
    const disabledWrapper = mount(PlTextarea, {
      props: { modelValue: 'text', disabled: true, clearable: true },
    });
    expect(disabledWrapper.classes()).toContain('pl-textarea--disabled');
    expect(disabledWrapper.find('textarea').attributes('disabled')).toBeDefined();
    expect(disabledWrapper.find('.pl-textarea__clear').exists()).toBe(false);

    const readonlyWrapper = mount(PlTextarea, {
      props: { modelValue: 'text', readonly: true, clearable: true },
    });
    expect(readonlyWrapper.classes()).toContain('pl-textarea--readonly');
    expect(readonlyWrapper.find('textarea').attributes('readonly')).toBeDefined();
    expect(readonlyWrapper.find('.pl-textarea__clear').exists()).toBe(false);

    const loadingWrapper = mount(PlTextarea, {
      props: { modelValue: 'text', loading: true, clearable: true, submitOnEnter: true },
    });
    expect(loadingWrapper.classes()).toContain('pl-textarea--loading');
    expect(loadingWrapper.find('textarea').attributes('aria-busy')).toBe('true');
    expect(loadingWrapper.find('.pl-textarea__loading').exists()).toBe(true);
    expect(loadingWrapper.find('.pl-textarea__clear').exists()).toBe(false);

    await loadingWrapper.find('textarea').trigger('keydown', { key: 'Enter' });
    expect(loadingWrapper.emitted('submit')).toBeUndefined();
    expect(loadingWrapper.emitted('enter')).toBeUndefined();
  });

  it('implements IME-safe submitOnEnter while preserving Shift+Enter newline', async () => {
    const wrapper = mount(PlTextarea, {
      props: { modelValue: '发送消息', submitOnEnter: true },
    });
    const textarea = wrapper.find('textarea');

    // Shift+Enter should NOT trigger submit
    const shiftEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      shiftKey: true,
      cancelable: true,
    });
    textarea.element.dispatchEvent(shiftEvent);
    expect(shiftEvent.defaultPrevented).toBe(false);
    expect(wrapper.emitted('submit')).toBeUndefined();

    // IME composing (isComposing) should prevent default newline and NOT submit
    const imeEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      isComposing: true,
      cancelable: true,
    });
    textarea.element.dispatchEvent(imeEvent);
    expect(imeEvent.defaultPrevented).toBe(true);
    expect(wrapper.emitted('submit')).toBeUndefined();

    // Safari keyCode 229 fallback should NOT submit
    const keyCode229Event = new KeyboardEvent('keydown', {
      key: 'Enter',
      keyCode: 229,
      cancelable: true,
    });
    textarea.element.dispatchEvent(keyCode229Event);
    expect(wrapper.emitted('submit')).toBeUndefined();

    // Normal Enter submits
    const normalEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      cancelable: true,
    });
    textarea.element.dispatchEvent(normalEvent);
    expect(normalEvent.defaultPrevented).toBe(true);
    expect(wrapper.emitted('submit')?.length).toBe(1);
    expect(wrapper.emitted('submit')?.[0]?.[0]).toBe('发送消息');
  });

  it('syncs validation status and native required constraint lifecycle', async () => {
    const statuses: TextareaStatus[] = ['error', 'warning', 'success'];
    statuses.forEach((status) => {
      const w = mount(PlTextarea, { props: { status } });
      expect(w.classes()).toContain(`pl-textarea--${status}`);
      if (status === 'error') {
        expect(w.find('textarea').attributes('aria-invalid')).toBe('true');
      }
    });

    const FormHost = defineComponent({
      components: { PlTextarea },
      setup() {
        const val = ref('');
        return { val };
      },
      template: '<form><PlTextarea v-model="val" required /></form>',
    });

    const wrapper = mount(FormHost);
    const textarea = wrapper.find('textarea');
    expect(textarea.attributes('aria-invalid')).toBe('false');

    await textarea.trigger('invalid');
    await nextTick();
    expect(textarea.attributes('aria-invalid')).toBe('true');
    expect(wrapper.find('.pl-textarea').classes()).toContain('pl-textarea--error');

    (textarea.element as HTMLTextAreaElement).value = '已填写';
    await textarea.trigger('input');
    await nextTick();
    expect(textarea.attributes('aria-invalid')).toBe('false');

    wrapper.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(wrapper.find('.pl-textarea').classes()).not.toContain('pl-textarea--error');
  });

  it('exposes focus, blur, select, and clear methods', async () => {
    const Host = defineComponent({
      components: { PlTextarea },
      setup() {
        const val = ref('hello');
        const taRef = ref<{
          focus: () => void;
          blur: () => void;
          select: () => void;
          clear: () => void;
        }>();
        return { val, taRef };
      },
      template: '<PlTextarea ref="taRef" v-model="val" />',
    });

    const wrapper = mount(Host, { attachTo: document.body });
    const taEl = wrapper.find('textarea').element as HTMLTextAreaElement;

    wrapper.vm.taRef?.focus();
    expect(document.activeElement).toBe(taEl);

    wrapper.vm.taRef?.clear();
    await nextTick();
    expect(wrapper.vm.val).toBe('');

    wrapper.vm.taRef?.blur();
    expect(document.activeElement).not.toBe(taEl);
    wrapper.unmount();
  });
});
