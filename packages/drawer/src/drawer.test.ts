import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import { resetOverlayStack } from '@peili-ui/shared';
import PlDrawer from './drawer.vue';
import PlDrawerGroup from './drawer-group.vue';
import type {
  DrawerCloseReason,
  DrawerDirection,
  DrawerSizePreset,
  DrawerVariant,
} from './props';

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

describe('PlDrawer', () => {
  it('renders semantic heading, aria attributes, default direction and close button', () => {
    const wrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        title: '配置抽屉',
        description: '修改当前项目的运行参数',
        teleported: false,
      },
      slots: {
        default: () => h('p', '正文内容'),
      },
    });

    const overlay = wrapper.find('.pl-overlay');
    const panel = wrapper.find('.pl-drawer');
    const title = wrapper.find('h2.pl-drawer__title');
    const desc = wrapper.find('p.pl-drawer__description');
    const closeBtn = wrapper.find('button.pl-drawer__close');

    expect(panel.exists()).toBe(true);
    expect(panel.attributes('id')).toMatch(/^pl-drawer-\d+$/);
    expect(panel.attributes('role')).toBe('dialog');
    expect(panel.attributes('aria-modal')).toBe('true');
    expect(panel.attributes('aria-labelledby')).toBe(title.attributes('id'));
    expect(panel.attributes('aria-describedby')).toBe(desc.attributes('id'));
    expect(panel.attributes('tabindex')).toBe('-1');
    expect(overlay.classes()).toContain('pl-drawer-overlay--rtl');
    expect(panel.classes()).toContain('pl-drawer--rtl');
    expect(panel.classes()).toContain('pl-drawer--default');
    expect(panel.classes()).toContain('pl-drawer--divider');
    expect(title.text()).toBe('配置抽屉');
    expect(desc.text()).toBe('修改当前项目的运行参数');
    expect(closeBtn.attributes('aria-label')).toBe('关闭');
  });

  it('supports ariaLabel without visible title and alertdialog role with body description', () => {
    const wrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        role: 'alertdialog',
        ariaLabel: '危险操作确认',
        teleported: false,
      },
      slots: {
        default: () => h('p', '重置后配置将无法恢复'),
      },
    });

    const panel = wrapper.find('.pl-drawer');
    const body = wrapper.find('.pl-drawer__body');

    expect(panel.attributes('role')).toBe('alertdialog');
    expect(panel.attributes('aria-labelledby')).toBeUndefined();
    expect(panel.attributes('aria-label')).toBe('危险操作确认');
    expect(panel.attributes('aria-describedby')).toBe(body.attributes('id'));
  });

  it('applies all directions, semantic variants and preset sizes', () => {
    const directions: DrawerDirection[] = ['rtl', 'ltr', 'ttb', 'btt'];
    directions.forEach((direction) => {
      const wrapper = mountAttached(PlDrawer, {
        props: { modelValue: true, direction, teleported: false },
      });
      expect(wrapper.find('.pl-overlay').classes()).toContain(`pl-drawer-overlay--${direction}`);
      expect(wrapper.find('.pl-drawer').classes()).toContain(`pl-drawer--${direction}`);
    });

    const variants: DrawerVariant[] = [
      'default',
      'secondary',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    variants.forEach((variant) => {
      const wrapper = mountAttached(PlDrawer, {
        props: { modelValue: true, variant, teleported: false },
      });
      expect(wrapper.find('.pl-drawer').classes()).toContain(`pl-drawer--${variant}`);
    });

    const sizes: DrawerSizePreset[] = ['xs', 'small', 'default', 'large'];
    sizes.forEach((size) => {
      const wrapper = mountAttached(PlDrawer, {
        props: { modelValue: true, size, teleported: false },
      });
      const classes = wrapper.find('.pl-drawer').classes();
      if (size === 'default') {
        expect(classes).not.toContain('pl-drawer--xs');
        expect(classes).not.toContain('pl-drawer--small');
        expect(classes).not.toContain('pl-drawer--large');
      } else {
        expect(classes).toContain(`pl-drawer--${size}`);
      }
      expect(wrapper.find('.pl-drawer').attributes('style')).toBeUndefined();
    });
  });

  it('applies custom numeric/string size, maxSize, fullscreen and divider=false layouts', () => {
    const numWrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        size: 480,
        maxSize: '90vw',
        divider: false,
        teleported: false,
      },
    });

    const numPanel = numWrapper.find('.pl-drawer');
    const numStyle = numPanel.attributes('style') ?? '';
    expect(numPanel.classes()).not.toContain('pl-drawer--divider');
    expect(numStyle).toContain('--pl-drawer-size: 480px');
    expect(numStyle).toContain('--pl-drawer-max-size: 90vw');

    const strWrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        direction: 'btt',
        size: '40%',
        maxSize: 520,
        teleported: false,
      },
    });
    const strStyle = strWrapper.find('.pl-drawer').attributes('style') ?? '';
    expect(strStyle).toContain('--pl-drawer-size: 40%');
    expect(strStyle).toContain('--pl-drawer-max-size: 520px');

    const fsWrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        fullscreen: true,
        teleported: false,
      },
    });
    expect(fsWrapper.find('.pl-overlay').classes()).toContain('pl-drawer-overlay--fullscreen');
    expect(fsWrapper.find('.pl-drawer').classes()).toContain('pl-drawer--fullscreen');
  });

  it('emits open/close with exact close reasons for close button, modal backdrop, escape and action', async () => {
    const reasons: DrawerCloseReason[] = [];
    const Host = defineComponent({
      components: { PlDrawer },
      setup() {
        const visible = ref(false);
        return { visible, reasons };
      },
      template: `
        <PlDrawer
          v-model="visible"
          title="测试"
          :teleported="false"
          @close="(r) => reasons.push(r)"
        >
          <template #footer="{ close }">
            <button type="button" class="action-close" @click="close">完成</button>
          </template>
        </PlDrawer>
      `,
    });

    const wrapper = mountAttached(Host);

    // 1. Close button
    wrapper.vm.visible = true;
    await nextTick();
    await wrapper.find('.pl-drawer__close').trigger('click');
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

  it('does not dismiss when dragging pointer from inside drawer onto backdrop', async () => {
    const wrapper = mountAttached(PlDrawer, {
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
      components: { PlDrawer },
      setup() {
        const lower = ref(true);
        const upper = ref(true);
        return { lower, upper, lowerClose, upperClose };
      },
      template: `
        <div>
          <PlDrawer v-model="lower" title="下层" :teleported="false" @close="lowerClose" />
          <PlDrawer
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

    const wrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        title: '拦截关闭',
        beforeClose,
        teleported: false,
      },
    });

    await wrapper.find('.pl-drawer__close').trigger('click');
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
    const wrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        title: '加载中',
        loading: true,
        teleported: false,
      },
      slots: {
        default: () => h('p', { class: 'body-text' }, '已隐藏内容'),
      },
    });

    const panel = wrapper.find('.pl-drawer');
    const closeBtn = wrapper.find('.pl-drawer__close');

    expect(panel.attributes('aria-busy')).toBe('true');
    expect(panel.classes()).toContain('pl-drawer--loading');
    expect(wrapper.find('.pl-drawer__loading').exists()).toBe(true);
    expect(wrapper.find('.body-text').exists()).toBe(false);
    expect(closeBtn.attributes('disabled')).toBeDefined();
    expect(closeBtn.attributes('aria-disabled')).toBe('true');

    await closeBtn.trigger('click');
    await wrapper.find('.pl-overlay').trigger('click');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    // Custom loading slot
    const customLoading = mountAttached(PlDrawer, {
      props: { modelValue: true, loading: true, teleported: false },
      slots: {
        loading: () => h('span', { class: 'custom-loader' }, '正在同步...'),
      },
    });
    expect(customLoading.find('.custom-loader').text()).toBe('正在同步...');
  });

  it('supports destroyOnClose and teleported', async () => {
    const wrapper = mountAttached(PlDrawer, {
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

    expect(wrapper.find('.pl-drawer').exists()).toBe(false);

    await wrapper.setProps({ modelValue: true });
    expect(wrapper.find('.pl-drawer').exists()).toBe(true);
    expect(wrapper.find('.inner-content').text()).toBe('内容');

    await wrapper.setProps({ modelValue: false });
    expect(wrapper.find('.pl-drawer').exists()).toBe(false);

    // Teleported to body
    mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        title: '传送到 body',
        teleported: true,
      },
    });
    const bodyDrawers = document.body.querySelectorAll('.pl-drawer');
    expect(bodyDrawers.length).toBeGreaterThan(0);
  });

  it('supports non-modal mode without aria-modal or body scroll lock', () => {
    const wrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        title: '非模态抽屉',
        modal: false,
        teleported: false,
      },
    });

    const panel = wrapper.find('.pl-drawer');
    const overlay = wrapper.find('.pl-overlay');

    expect(panel.attributes('aria-modal')).toBeUndefined();
    expect(panel.classes()).toContain('pl-drawer--non-modal');
    expect(overlay.classes()).toContain('pl-drawer-overlay--non-modal');
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  it('renders prefix, header, suffix and footer slots with close scope and omits header when empty', async () => {
    const wrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        teleported: false,
      },
      slots: {
        prefix: () => h('span', { class: 'custom-prefix' }, '!'),
        header: ({ titleId }) => h('h2', { id: `${titleId}-inner`, class: 'custom-header' }, '自定义头'),
        suffix: ({ close }) => h('button', { type: 'button', class: 'suffix-btn', onClick: close }, '重置'),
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

    const headerless = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        showClose: false,
        ariaLabel: '无头部抽屉',
        teleported: false,
      },
    });
    expect(headerless.find('.pl-drawer__header').exists()).toBe(false);
  });

  it('supports polymorphic panel via as prop and uncontrolled trigger with asChild', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    const formWrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        title: '表单抽屉',
        as: 'form',
        teleported: false,
      },
      attrs: {
        onSubmit,
      },
    });

    const formEl = formWrapper.find('form.pl-drawer');
    expect(formEl.exists()).toBe(true);
    await formEl.trigger('submit');
    expect(onSubmit).toHaveBeenCalledTimes(1);

    // Navigation drawer via as="nav"
    const navWrapper = mountAttached(PlDrawer, {
      props: {
        modelValue: true,
        direction: 'ltr',
        as: 'nav',
        ariaLabel: '侧边导航',
        teleported: false,
      },
    });
    expect(navWrapper.find('nav.pl-drawer').exists()).toBe(true);

    // Uncontrolled trigger with asChild=true (no extra span wrapper)
    const asChildWrapper = mountAttached(PlDrawer, {
      props: {
        title: '无包裹触发',
        asChild: true,
        teleported: false,
      },
      slots: {
        trigger: () => h('button', { type: 'button', class: 'direct-trigger' }, '打开'),
        default: () => h('p', '抽屉正文'),
      },
    });

    expect(asChildWrapper.find('.pl-drawer__trigger').exists()).toBe(false);
    const triggerBtn = asChildWrapper.find('.direct-trigger');
    expect(triggerBtn.attributes('aria-haspopup')).toBe('dialog');
    expect(triggerBtn.attributes('aria-expanded')).toBe('false');
    expect(triggerBtn.attributes('aria-controls')).toBe(
      asChildWrapper.find('.pl-drawer').attributes('id'),
    );

    await triggerBtn.trigger('click');
    await nextTick();
    expect(triggerBtn.attributes('aria-expanded')).toBe('true');
    expect(asChildWrapper.find('.pl-overlay').attributes('style') ?? '').not.toContain('display: none');
  });

  it('supports disabled trigger and plain text trigger keyboard activation (Enter keydown / Space keyup)', async () => {
    const disabledWrapper = mountAttached(PlDrawer, {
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
    const textWrapper = mountAttached(PlDrawer, {
      props: {
        title: '文本触发',
        teleported: false,
      },
      slots: {
        trigger: () => '点击打开',
      },
    });
    const spanTrigger = textWrapper.find('.pl-drawer__trigger');
    expect(spanTrigger.attributes('role')).toBe('button');
    expect(spanTrigger.attributes('tabindex')).toBe('0');

    // Space keydown should not open yet; Space keyup opens
    await spanTrigger.trigger('keydown', { key: ' ' });
    expect(textWrapper.emitted('open')).toBeUndefined();
    await spanTrigger.trigger('keyup', { key: ' ' });
    await nextTick();
    expect(textWrapper.emitted('open')).toHaveLength(1);
  });

  it('manages focus with autofocus priority, Tab trapping, and focus restoration', async () => {
    const outerBtn = document.createElement('button');
    outerBtn.textContent = '外部按钮';
    document.body.appendChild(outerBtn);
    outerBtn.focus();

    const Host = defineComponent({
      components: { PlDrawer },
      setup() {
        const visible = ref(false);
        return { visible };
      },
      template: `
        <PlDrawer v-model="visible" title="焦点管理" :teleported="false">
          <input type="text" class="first-input" />
          <template #footer="{ close }">
            <button type="button" class="safe-cancel" autofocus @click="close">取消</button>
            <button type="button" class="confirm-btn">确认</button>
          </template>
        </PlDrawer>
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
    expect(document.activeElement).toBe(wrapper.find('.pl-drawer__close').element);

    // Close restores focus back to outer button
    wrapper.vm.visible = false;
    await nextTick();
    expect(document.activeElement).toBe(outerBtn);
  });

  it('exposes open, close and toggle methods', async () => {
    const wrapper = mountAttached(PlDrawer, {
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

describe('PlDrawerGroup', () => {
  it('propagates shared defaults to child drawers and lets child props override', () => {
    const Host = defineComponent({
      components: { PlDrawerGroup, PlDrawer },
      template: `
        <PlDrawerGroup
          direction="ltr"
          variant="warning"
          size="small"
          :divider="false"
          :teleported="false"
        >
          <PlDrawer :model-value="true" title="继承组配置" />
          <PlDrawer
            :model-value="true"
            title="子项覆盖"
            direction="btt"
            variant="destructive"
            size="large"
            :divider="true"
          />
        </PlDrawerGroup>
      `,
    });

    const wrapper = mountAttached(Host);
    const panels = wrapper.findAll('.pl-drawer');

    expect(panels[0].classes()).toContain('pl-drawer--ltr');
    expect(panels[0].classes()).toContain('pl-drawer--warning');
    expect(panels[0].classes()).toContain('pl-drawer--small');
    expect(panels[0].classes()).not.toContain('pl-drawer--divider');

    expect(panels[1].classes()).toContain('pl-drawer--btt');
    expect(panels[1].classes()).toContain('pl-drawer--destructive');
    expect(panels[1].classes()).toContain('pl-drawer--large');
    expect(panels[1].classes()).toContain('pl-drawer--divider');
  });

  it('closes previous sibling drawer when exclusive=true', async () => {
    const Host = defineComponent({
      components: { PlDrawerGroup, PlDrawer },
      setup() {
        const first = ref(true);
        const second = ref(false);
        return { first, second };
      },
      template: `
        <PlDrawerGroup exclusive :teleported="false">
          <PlDrawer v-model="first" title="抽屉一" />
          <PlDrawer v-model="second" title="抽屉二" />
        </PlDrawerGroup>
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
