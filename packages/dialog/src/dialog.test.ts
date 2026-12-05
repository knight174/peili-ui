import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import { resetOverlayStack } from '@peili-ui/shared';
import PlDialog from './dialog.vue';
import PlDialogGroup from './dialog-group.vue';
import type { DialogCloseReason, DialogSize, DialogVariant } from './props';

const mountedWrappers: VueWrapper<any>[] = [];

function mountAttached<T extends Parameters<typeof mount>[0]>(
  component: T,
  options?: Parameters<typeof mount>[1],
) {
  const wrapper = mount(component, {
    attachTo: document.body,
    ...options,
  });
  mountedWrappers.push(wrapper);
  return wrapper;
}

afterEach(() => {
  while (mountedWrappers.length > 0) {
    mountedWrappers.pop()?.unmount();
  }
  resetOverlayStack();
  document.body.style.overflow = '';
  document.body.innerHTML = '';
});

describe('PlDialog', () => {
  it('renders semantic heading, aria attributes, and default close button', () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '操作提示',
        description: '请确认下方信息后继续',
        teleported: false,
      },
      slots: {
        default: () => h('p', '正文内容'),
      },
    });

    const panel = wrapper.find('.pl-dialog');
    const title = wrapper.find('h2.pl-dialog__title');
    const desc = wrapper.find('p.pl-dialog__description');
    const closeBtn = wrapper.find('button.pl-dialog__close');

    expect(panel.exists()).toBe(true);
    expect(panel.attributes('id')).toMatch(/^pl-dialog-\d+$/);
    expect(panel.attributes('role')).toBe('dialog');
    expect(panel.attributes('aria-modal')).toBe('true');
    expect(panel.attributes('aria-labelledby')).toBe(title.attributes('id'));
    expect(panel.attributes('aria-describedby')).toBe(desc.attributes('id'));
    expect(panel.attributes('tabindex')).toBe('-1');
    expect(panel.classes()).toContain('pl-dialog--default');
    expect(title.text()).toBe('操作提示');
    expect(desc.text()).toBe('请确认下方信息后继续');
    expect(closeBtn.attributes('aria-label')).toBe('关闭');
  });

  it('supports ariaLabel without visible title and alertdialog role with body description', () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        role: 'alertdialog',
        ariaLabel: '删除确认',
        teleported: false,
      },
      slots: {
        default: () => h('p', '删除后无法恢复'),
      },
    });

    const panel = wrapper.find('.pl-dialog');
    const body = wrapper.find('.pl-dialog__body');

    expect(panel.attributes('role')).toBe('alertdialog');
    expect(panel.attributes('aria-labelledby')).toBeUndefined();
    expect(panel.attributes('aria-label')).toBe('删除确认');
    expect(panel.attributes('aria-describedby')).toBe(body.attributes('id'));
  });

  it('applies all semantic variants and size modifiers', () => {
    const variants: DialogVariant[] = [
      'default',
      'secondary',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    variants.forEach((variant) => {
      const wrapper = mountAttached(PlDialog, {
        props: { modelValue: true, variant, teleported: false },
      });
      expect(wrapper.find('.pl-dialog').classes()).toContain(`pl-dialog--${variant}`);
    });

    const sizes: DialogSize[] = ['xs', 'small', 'default', 'large'];
    sizes.forEach((size) => {
      const wrapper = mountAttached(PlDialog, {
        props: { modelValue: true, size, teleported: false },
      });
      const classes = wrapper.find('.pl-dialog').classes();
      if (size === 'default') {
        expect(classes).not.toContain('pl-dialog--xs');
        expect(classes).not.toContain('pl-dialog--small');
        expect(classes).not.toContain('pl-dialog--large');
      } else {
        expect(classes).toContain(`pl-dialog--${size}`);
      }
    });
  });

  it('applies width, maxWidth, top, fullscreen, scrollBehavior and divider layouts', () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        width: 480,
        maxWidth: '90vw',
        alignCenter: false,
        top: 64,
        scrollBehavior: 'outside',
        divider: true,
        teleported: false,
      },
    });

    const overlay = wrapper.find('.pl-overlay');
    const panel = wrapper.find('.pl-dialog');
    const style = panel.attributes('style') ?? '';

    expect(overlay.classes()).toContain('pl-dialog-overlay--top');
    expect(overlay.classes()).toContain('pl-dialog-overlay--scroll-outside');
    expect(panel.classes()).toContain('pl-dialog--scroll-outside');
    expect(panel.classes()).toContain('pl-dialog--divider');
    expect(style).toContain('--pl-dialog-width: 480px');
    expect(style).toContain('--pl-dialog-max-width: 90vw');
    expect(style).toContain('--pl-dialog-top: 64px');

    const fsWrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        fullscreen: true,
        teleported: false,
      },
    });
    expect(fsWrapper.find('.pl-overlay').classes()).toContain('pl-dialog-overlay--fullscreen');
    expect(fsWrapper.find('.pl-dialog').classes()).toContain('pl-dialog--fullscreen');
  });

  it('emits open/close with exact close reasons for close button, modal backdrop, escape and action', async () => {
    const reasons: DialogCloseReason[] = [];
    const Host = defineComponent({
      components: { PlDialog },
      setup() {
        const visible = ref(false);
        return { visible, reasons };
      },
      template: `
        <PlDialog
          v-model="visible"
          title="测试"
          :teleported="false"
          @close="(r) => reasons.push(r)"
        >
          <template #footer="{ close }">
            <button type="button" class="action-close" @click="close">完成</button>
          </template>
        </PlDialog>
      `,
    });

    const wrapper = mountAttached(Host);

    // 1. Close button
    wrapper.vm.visible = true;
    await nextTick();
    await wrapper.find('.pl-dialog__close').trigger('click');
    await nextTick();
    expect(wrapper.vm.visible).toBe(false);
    expect(reasons).toEqual(['close-button']);

    // 2. Backdrop click
    wrapper.vm.visible = true;
    await nextTick();
    await wrapper.find('.pl-overlay').trigger('click');
    await nextTick();
    expect(wrapper.vm.visible).toBe(false);
    expect(reasons).toEqual(['close-button', 'modal']);

    // 3. Escape key
    wrapper.vm.visible = true;
    await nextTick();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(wrapper.vm.visible).toBe(false);
    expect(reasons).toEqual(['close-button', 'modal', 'escape']);

    // 4. Scoped footer action close
    wrapper.vm.visible = true;
    await nextTick();
    await wrapper.find('.action-close').trigger('click');
    await nextTick();
    expect(wrapper.vm.visible).toBe(false);
    expect(reasons).toEqual(['close-button', 'modal', 'escape', 'action']);
  });

  it('does not dismiss when dragging pointer from inside dialog onto backdrop', async () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '防误关',
        teleported: false,
      },
      slots: {
        default: () => h('input', { type: 'text', class: 'inner-input' }),
      },
    });

    const innerInput = wrapper.find('.inner-input');
    const overlay = wrapper.find('.pl-overlay');

    await innerInput.trigger('pointerdown');
    await overlay.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    // Subsequent clean click on backdrop closes normally
    await overlay.trigger('pointerdown');
    await overlay.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('honors closeOnClickModal=false and closeOnPressEscape=false without leaking Escape to lower modal', async () => {
    const lowerClose = vi.fn();
    const upperClose = vi.fn();

    const Host = defineComponent({
      components: { PlDialog },
      setup() {
        const lower = ref(true);
        const upper = ref(true);
        return { lower, upper, lowerClose, upperClose };
      },
      template: `
        <div>
          <PlDialog v-model="lower" title="下层" :teleported="false" @close="lowerClose" />
          <PlDialog
            v-model="upper"
            title="上层"
            :teleported="false"
            :close-on-click-modal="false"
            :close-on-press-escape="false"
            @close="upperClose"
          />
        </div>
      `,
    });

    const wrapper = mountAttached(Host);
    await nextTick();

    const overlays = wrapper.findAll('.pl-overlay');
    await overlays[1].trigger('click');
    expect(wrapper.vm.upper).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(wrapper.vm.upper).toBe(true);
    expect(wrapper.vm.lower).toBe(true);
    expect(upperClose).not.toHaveBeenCalled();
    expect(lowerClose).not.toHaveBeenCalled();
  });

  it('supports sync and async beforeClose hooks', async () => {
    let allow = false;
    const beforeClose = vi.fn(async () => allow);

    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '拦截关闭',
        beforeClose,
        teleported: false,
      },
    });

    await wrapper.find('.pl-dialog__close').trigger('click');
    await Promise.resolve();
    expect(beforeClose).toHaveBeenCalledWith('close-button');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    allow = true;
    await wrapper.find('.pl-overlay').trigger('click');
    await Promise.resolve();
    expect(beforeClose).toHaveBeenCalledWith('modal');
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('handles loading state with aria-busy, spinner, custom slot and blocks interactive close', async () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '提交中',
        loading: true,
        teleported: false,
      },
      slots: {
        default: () => h('p', { class: 'body-text' }, '已隐藏内容'),
      },
    });

    const panel = wrapper.find('.pl-dialog');
    const closeBtn = wrapper.find('.pl-dialog__close');

    expect(panel.attributes('aria-busy')).toBe('true');
    expect(panel.classes()).toContain('pl-dialog--loading');
    expect(wrapper.find('.pl-dialog__loading').exists()).toBe(true);
    expect(wrapper.find('.body-text').exists()).toBe(false);
    expect(closeBtn.attributes('disabled')).toBeDefined();
    expect(closeBtn.attributes('aria-disabled')).toBe('true');

    await closeBtn.trigger('click');
    await wrapper.find('.pl-overlay').trigger('click');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    // Custom loading slot
    const customLoading = mountAttached(PlDialog, {
      props: { modelValue: true, loading: true, teleported: false },
      slots: {
        loading: () => h('span', { class: 'custom-loader' }, '请稍候...'),
      },
    });
    expect(customLoading.find('.custom-loader').text()).toBe('请稍候...');
  });

  it('supports destroyOnClose and teleported', async () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: false,
        title: '销毁测试',
        destroyOnClose: true,
        teleported: false,
      },
      slots: {
        default: () => h('span', { class: 'inner-content' }, '内容'),
      },
    });

    expect(wrapper.find('.pl-dialog').exists()).toBe(false);

    await wrapper.setProps({ modelValue: true });
    expect(wrapper.find('.pl-dialog').exists()).toBe(true);
    expect(wrapper.find('.inner-content').text()).toBe('内容');

    await wrapper.setProps({ modelValue: false });
    expect(wrapper.find('.pl-dialog').exists()).toBe(false);

    // Teleported to body
    mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '传送到 body',
        teleported: true,
      },
    });
    const bodyDialogs = document.body.querySelectorAll('.pl-dialog');
    expect(bodyDialogs.length).toBeGreaterThan(0);
  });

  it('supports non-modal mode without aria-modal or body scroll lock', () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '非模态窗口',
        modal: false,
        teleported: false,
      },
    });

    const panel = wrapper.find('.pl-dialog');
    const overlay = wrapper.find('.pl-overlay');

    expect(panel.attributes('aria-modal')).toBeUndefined();
    expect(panel.classes()).toContain('pl-dialog--non-modal');
    expect(overlay.classes()).toContain('pl-dialog-overlay--non-modal');
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  it('renders prefix, header, suffix and footer slots with close scope', async () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        teleported: false,
      },
      slots: {
        prefix: () => h('span', { class: 'custom-prefix' }, '!'),
        header: ({ titleId }) => h('h2', { id: `${titleId}-inner`, class: 'custom-header' }, '自定义头'),
        suffix: ({ close }) => h('button', { type: 'button', class: 'suffix-btn', onClick: close }, '帮助'),
        default: () => h('div', { class: 'main-body' }, '主体'),
        footer: ({ close }) => h('button', { type: 'button', class: 'footer-btn', onClick: close }, '关闭'),
      },
    });

    expect(wrapper.find('.custom-prefix').exists()).toBe(true);
    expect(wrapper.find('.custom-header').text()).toBe('自定义头');
    expect(wrapper.find('.suffix-btn').exists()).toBe(true);
    expect(wrapper.find('.main-body').text()).toBe('主体');

    await wrapper.find('.footer-btn').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
  });

  it('supports polymorphic panel via as prop and uncontrolled trigger with asChild', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    const formWrapper = mountAttached(PlDialog, {
      props: {
        modelValue: true,
        title: '表单弹窗',
        as: 'form',
        teleported: false,
      },
      attrs: {
        onSubmit,
      },
    });

    const formEl = formWrapper.find('form.pl-dialog');
    expect(formEl.exists()).toBe(true);
    await formEl.trigger('submit');
    expect(onSubmit).toHaveBeenCalledTimes(1);

    // Uncontrolled trigger with asChild=true (no extra span wrapper)
    const asChildWrapper = mountAttached(PlDialog, {
      props: {
        title: '无包裹触发',
        asChild: true,
        teleported: false,
      },
      slots: {
        trigger: () => h('button', { type: 'button', class: 'direct-trigger' }, '打开'),
        default: () => h('p', '弹窗正文'),
      },
    });

    expect(asChildWrapper.find('.pl-dialog__trigger').exists()).toBe(false);
    const triggerBtn = asChildWrapper.find('.direct-trigger');
    expect(triggerBtn.attributes('aria-haspopup')).toBe('dialog');
    expect(triggerBtn.attributes('aria-expanded')).toBe('false');
    expect(triggerBtn.attributes('aria-controls')).toBe(
      asChildWrapper.find('.pl-dialog').attributes('id'),
    );

    await triggerBtn.trigger('click');
    await nextTick();
    expect(triggerBtn.attributes('aria-expanded')).toBe('true');
    expect(asChildWrapper.find('.pl-overlay').attributes('style') ?? '').not.toContain('display: none');
  });

  it('supports disabled trigger and plain text trigger keyboard activation', async () => {
    const disabledWrapper = mountAttached(PlDialog, {
      props: {
        title: '已禁用',
        disabled: true,
        asChild: true,
        teleported: false,
      },
      slots: {
        trigger: () => h('button', { type: 'button', class: 'disabled-trigger' }, '打开'),
      },
    });

    const btn = disabledWrapper.find('.disabled-trigger');
    expect(btn.attributes('aria-disabled')).toBe('true');
    await btn.trigger('click');
    expect(disabledWrapper.emitted('open')).toBeUndefined();

    // Plain text trigger gets role=button + keyboard Enter/Space
    const textWrapper = mountAttached(PlDialog, {
      props: {
        title: '文本触发',
        teleported: false,
      },
      slots: {
        trigger: () => '点击打开',
      },
    });
    const spanTrigger = textWrapper.find('.pl-dialog__trigger');
    expect(spanTrigger.attributes('role')).toBe('button');
    expect(spanTrigger.attributes('tabindex')).toBe('0');
    await spanTrigger.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(textWrapper.emitted('open')).toHaveLength(1);
  });

  it('manages focus with autofocus priority, Tab trapping, and focus restoration', async () => {
    const outerBtn = document.createElement('button');
    outerBtn.textContent = '外部按钮';
    document.body.appendChild(outerBtn);
    outerBtn.focus();

    const Host = defineComponent({
      components: { PlDialog },
      setup() {
        const visible = ref(false);
        return { visible };
      },
      template: `
        <PlDialog v-model="visible" title="焦点管理" :teleported="false">
          <input type="text" class="first-input" />
          <template #footer="{ close }">
            <button type="button" class="safe-cancel" autofocus @click="close">取消</button>
            <button type="button" class="confirm-btn">确认</button>
          </template>
        </PlDialog>
      `,
    });

    const wrapper = mountAttached(Host);
    wrapper.vm.visible = true;
    await nextTick();
    await nextTick();

    // [autofocus] receives initial focus over close button and input
    expect(document.activeElement).toBe(wrapper.find('.safe-cancel').element);

    // Tab cycles from last focusable back to first focusable inside modal
    const confirmBtn = wrapper.find('.confirm-btn').element as HTMLElement;
    confirmBtn.focus();
    const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    document.dispatchEvent(tabEvent);
    expect(tabEvent.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(wrapper.find('.pl-dialog__close').element);

    // Close restores focus back to outer button
    wrapper.vm.visible = false;
    await nextTick();
    expect(document.activeElement).toBe(outerBtn);
  });

  it('exposes open, close and toggle methods', async () => {
    const wrapper = mountAttached(PlDialog, {
      props: {
        title: '实例方法',
        teleported: false,
      },
    });

    const vm = wrapper.vm as unknown as { open: () => void; close: () => void; toggle: () => void };
    vm.open();
    await nextTick();
    expect(wrapper.emitted('open')).toHaveLength(1);

    vm.toggle();
    await nextTick();
    expect(wrapper.emitted('close')).toHaveLength(1);

    vm.toggle();
    await nextTick();
    expect(wrapper.emitted('open')).toHaveLength(2);

    vm.close();
    await nextTick();
    expect(wrapper.emitted('close')).toHaveLength(2);
  });
});

describe('PlDialogGroup', () => {
  it('propagates shared defaults to child dialogs and lets child props override', () => {
    const Host = defineComponent({
      components: { PlDialogGroup, PlDialog },
      template: `
        <PlDialogGroup variant="warning" size="small" :divider="true" :teleported="false">
          <PlDialog :model-value="true" title="继承组配置" />
          <PlDialog :model-value="true" title="子项覆盖" variant="destructive" size="large" :divider="false" />
        </PlDialogGroup>
      `,
    });

    const wrapper = mountAttached(Host);
    const panels = wrapper.findAll('.pl-dialog');

    expect(panels[0].classes()).toContain('pl-dialog--warning');
    expect(panels[0].classes()).toContain('pl-dialog--small');
    expect(panels[0].classes()).toContain('pl-dialog--divider');

    expect(panels[1].classes()).toContain('pl-dialog--destructive');
    expect(panels[1].classes()).toContain('pl-dialog--large');
    expect(panels[1].classes()).not.toContain('pl-dialog--divider');
  });

  it('closes previous sibling dialog when exclusive=true', async () => {
    const Host = defineComponent({
      components: { PlDialogGroup, PlDialog },
      setup() {
        const first = ref(true);
        const second = ref(false);
        return { first, second };
      },
      template: `
        <PlDialogGroup exclusive :teleported="false">
          <PlDialog v-model="first" title="弹窗一" />
          <PlDialog v-model="second" title="弹窗二" />
        </PlDialogGroup>
      `,
    });

    const wrapper = mountAttached(Host);
    await nextTick();
    expect(wrapper.vm.first).toBe(true);
    expect(wrapper.vm.second).toBe(false);

    wrapper.vm.second = true;
    await nextTick();
    expect(wrapper.vm.second).toBe(true);
    expect(wrapper.vm.first).toBe(false);
  });
});
