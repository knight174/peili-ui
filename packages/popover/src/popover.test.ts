import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import { resetOverlayStack } from '@peili-ui/shared';
import PlPopover from './popover.vue';
import PlPopoverGroup from './popover-group.vue';
import type { PopoverSize, PopoverVariant } from './props';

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

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  while (mountedWrappers.length > 0) {
    mountedWrappers.pop()?.unmount();
  }
  resetOverlayStack();
  document.body.innerHTML = '';
  vi.useRealTimers();
});

describe('PlPopover', () => {
  it('renders defaults with dialog semantics and binds aria attributes directly on single trigger element', () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '气泡标题',
        content: '这里是气泡卡片内容',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '打开卡片'),
      },
    });

    const triggerBtn = wrapper.find('button');
    const panel = wrapper.find('.pl-popover__panel');
    const title = wrapper.find('.pl-popover__title');
    const popup = wrapper.find('.pl-popup');

    expect(triggerBtn.exists()).toBe(true);
    expect(panel.exists()).toBe(true);
    expect(panel.attributes('id')).toMatch(/^pl-popover-\d+$/);
    expect(panel.attributes('role')).toBe('dialog');
    expect(panel.attributes('aria-modal')).toBe('false');
    expect(panel.attributes('aria-labelledby')).toBe(title.attributes('id'));
    expect(panel.attributes('tabindex')).toBe('-1');

    expect(triggerBtn.attributes('aria-expanded')).toBe('false');
    expect(triggerBtn.attributes('aria-controls')).toBe(panel.attributes('id'));
    expect(triggerBtn.attributes('aria-haspopup')).toBe('dialog');

    expect(title.text()).toBe('气泡标题');
    expect(wrapper.find('.pl-popover__body').text()).toBe('这里是气泡卡片内容');

    expect(popup.classes()).toContain('pl-popover');
    expect(popup.classes()).toContain('pl-popover--default');
    expect(popup.classes()).not.toContain('pl-popover--xs');
    expect(wrapper.find('.pl-popup__arrow').attributes('aria-hidden')).toBe('true');
  });

  it('omits aria-haspopup when role is non-dialog and supports ariaLabel without title', () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        content: '纯区域说明',
        role: 'region',
        ariaLabel: '补充说明区域',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    const triggerBtn = wrapper.find('button');
    const panel = wrapper.find('.pl-popover__panel');

    expect(panel.attributes('role')).toBe('region');
    expect(panel.attributes('aria-modal')).toBeUndefined();
    expect(panel.attributes('aria-labelledby')).toBeUndefined();
    expect(panel.attributes('aria-label')).toBe('补充说明区域');
    expect(triggerBtn.attributes('aria-haspopup')).toBeUndefined();
    expect(triggerBtn.attributes('aria-expanded')).toBe('false');
  });

  it('does not override author-provided ARIA attributes on trigger', () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '自定义',
        teleported: false,
      },
      slots: {
        default: () => h('button', {
          type: 'button',
          'aria-controls': 'custom-panel',
          'aria-haspopup': 'false',
        }, '触发'),
      },
    });

    const triggerBtn = wrapper.find('button');
    expect(triggerBtn.attributes('aria-controls')).toBe('custom-panel');
    expect(triggerBtn.attributes('aria-haspopup')).toBe('false');
  });

  it('wraps plain text triggers in keyboard-operable focusable span for click trigger', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '名词解释',
        content: '可通过 Enter 或 Space 展开',
        teleported: false,
      },
      slots: {
        default: () => '点击查看',
      },
    });

    const triggerSpan = wrapper.find('.pl-popover__trigger');
    const popup = wrapper.find('.pl-popup');

    expect(triggerSpan.exists()).toBe(true);
    expect(triggerSpan.attributes('tabindex')).toBe('0');
    expect(triggerSpan.attributes('role')).toBe('button');
    expect(triggerSpan.attributes('aria-expanded')).toBe('false');
    expect(popup.isVisible()).toBe(false);

    await triggerSpan.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(popup.isVisible()).toBe(true);
    expect(triggerSpan.attributes('aria-expanded')).toBe('true');

    await triggerSpan.trigger('keydown', { key: ' ' });
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(triggerSpan.attributes('aria-expanded')).toBe('false');
  });

  it.each<PopoverVariant>([
    'default',
    'secondary',
    'inverted',
    'primary',
    'destructive',
    'success',
    'warning',
    'info',
  ])('applies variant class for %s', (variant) => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '标题',
        content: '内容',
        variant,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    expect(wrapper.find('.pl-popup').classes()).toContain(`pl-popover--${variant}`);
  });

  it.each<PopoverSize>(['xs', 'small', 'large'])('applies size class for %s', (size) => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '标题',
        content: '内容',
        size,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    expect(wrapper.find('.pl-popup').classes()).toContain(`pl-popover--${size}`);
  });

  it('toggles on click, closes on outside click and Escape, and respects closeOnClickOutside=false and closeOnEscape=false', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '点击气泡',
        content: '详情',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '切换'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    await reference.trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([true]);
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);

    // Click outside dismisses
    document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(wrapper.emitted('visible-change')?.[1]).toEqual([false]);

    // Disable closeOnClickOutside & closeOnEscape
    await wrapper.setProps({ closeOnClickOutside: false, closeOnEscape: false });
    await reference.trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    // Re-enable closeOnEscape
    await wrapper.setProps({ closeOnEscape: true });
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(popup.isVisible()).toBe(false);
  });

  it('supports hover trigger with openDelay/closeDelay and interactive hover persistence', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '悬停卡片',
        content: '内容',
        trigger: 'hover',
        openDelay: 200,
        closeDelay: 150,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '悬停'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    await reference.trigger('mouseenter');
    vi.advanceTimersByTime(150);
    await nextTick();
    expect(popup.isVisible()).toBe(false);

    vi.advanceTimersByTime(50);
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    // Moving pointer into panel keeps popover open
    await reference.trigger('mouseleave');
    await popup.trigger('mouseenter');
    vi.advanceTimersByTime(300);
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    // Leaving panel closes after closeDelay
    await popup.trigger('mouseleave');
    vi.advanceTimersByTime(100);
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    vi.advanceTimersByTime(50);
    await nextTick();
    expect(popup.isVisible()).toBe(false);
  });

  it('supports focus trigger and closes when focus leaves popup content', async () => {
    const outsideBtn = document.createElement('button');
    outsideBtn.textContent = '外部按钮';
    document.body.appendChild(outsideBtn);

    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '聚焦气泡',
        trigger: 'focus',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'trigger-btn' }, '聚焦'),
        content: () => h('button', { type: 'button', class: 'inner-btn' }, '内部操作'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    await reference.trigger('focusin');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    // Focusing outside button blurs popup content and closes it
    outsideBtn.focus();
    await popup.trigger('focusout', { relatedTarget: outsideBtn });
    vi.advanceTimersByTime(10);
    await nextTick();
    expect(popup.isVisible()).toBe(false);
  });

  it('supports controlled v-model:visible and expose methods (open, close, toggle, updatePosition)', async () => {
    const visible = ref(false);
    const Host = defineComponent({
      setup() {
        const popoverRef = ref<InstanceType<typeof PlPopover>>();
        return { visible, popoverRef };
      },
      render() {
        return h(
          PlPopover,
          {
            ref: 'popoverRef',
            visible: this.visible,
            'onUpdate:visible': (val: boolean) => {
              this.visible = val;
            },
            trigger: 'manual',
            title: '受控气泡',
            content: '内容',
            teleported: false,
          },
          {
            default: () => h('button', { type: 'button' }, '目标'),
          },
        );
      },
    });

    const wrapper = mountAttached(Host);
    const popup = wrapper.find('.pl-popup');
    expect(popup.isVisible()).toBe(false);

    visible.value = true;
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    wrapper.vm.popoverRef?.close();
    await nextTick();
    expect(visible.value).toBe(false);
    expect(popup.isVisible()).toBe(false);

    wrapper.vm.popoverRef?.open();
    await nextTick();
    expect(visible.value).toBe(true);
    expect(popup.isVisible()).toBe(true);

    wrapper.vm.popoverRef?.toggle();
    await nextTick();
    expect(visible.value).toBe(false);
    expect(popup.isVisible()).toBe(false);

    expect(() => wrapper.vm.popoverRef?.updatePosition()).not.toThrow();
  });

  it('prevents opening when disabled and closes when disabled turns true while open', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '可禁用',
        content: '内容',
        disabled: false,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '按钮'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    await reference.trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    await wrapper.setProps({ disabled: true });
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(wrapper.find('button').attributes('aria-expanded')).toBeUndefined();

    await reference.trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(false);
  });

  it('renders loading state with spinner, aria-busy, and custom #loading slot', () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '异步加载',
        content: '正式内容',
        loading: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '加载'),
        footer: () => h('div', { class: 'test-footer' }, '操作区'),
      },
    });

    const panel = wrapper.find('.pl-popover__panel');
    expect(panel.attributes('aria-busy')).toBe('true');
    expect(wrapper.find('.pl-popup').classes()).toContain('pl-popover--loading');
    expect(wrapper.find('.pl-popover__spinner').attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('.test-footer').exists()).toBe(false);

    const customWrapper = mountAttached(PlPopover, {
      props: {
        loading: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '加载'),
        loading: () => h('span', { class: 'custom-loader' }, '正在获取数据…'),
      },
    });

    expect(customWrapper.find('.custom-loader').text()).toBe('正在获取数据…');
  });

  it('renders prefix, title, suffix, content, and footer slots with scoped close helper', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        width: 300,
        maxWidth: 420,
        showArrow: false,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'open-btn' }, '展开'),
        prefix: () => h('span', { class: 'test-prefix' }, '★'),
        title: () => h('span', { class: 'test-title' }, '自定义标题'),
        suffix: () => h('span', { class: 'test-suffix' }, 'NEW'),
        content: ({ close }: { close: () => void }) => h('div', [
          h('p', { class: 'test-body' }, '正文内容'),
          h('button', { type: 'button', class: 'inline-close', onClick: close }, '内联关闭'),
        ]),
        footer: ({ close }: { close: () => void }) => h('button', {
          type: 'button',
          class: 'footer-close',
          onClick: close,
        }, '完成'),
      },
    });

    const popup = wrapper.find('.pl-popup');
    expect(wrapper.find('.pl-popup__arrow').exists()).toBe(false);
    expect(popup.attributes('style')).toContain('--pl-popover-width: 300px');
    expect(popup.attributes('style')).toContain('--pl-popover-max-width: 420px');
    expect(wrapper.find('.pl-popover__prefix .test-prefix').text()).toBe('★');
    expect(wrapper.find('.pl-popover__title .test-title').text()).toBe('自定义标题');
    expect(wrapper.find('.pl-popover__suffix .test-suffix').text()).toBe('NEW');
    expect(wrapper.find('.test-body').text()).toBe('正文内容');

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    await wrapper.find('.footer-close').trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(false);
  });

  it('renders close button with accessible label, closes popover, and returns focus to trigger', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '带关闭按钮',
        content: '卡片说明',
        showClose: true,
        closeLabel: '关闭提示卡片',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'trigger-btn' }, '打开'),
      },
    });

    const triggerBtn = wrapper.find('.trigger-btn').element as HTMLButtonElement;
    const popup = wrapper.find('.pl-popup');
    const closeBtn = wrapper.find('.pl-popover__close');

    expect(closeBtn.exists()).toBe(true);
    expect(closeBtn.attributes('type')).toBe('button');
    expect(closeBtn.attributes('aria-label')).toBe('关闭提示卡片');
    expect(closeBtn.find('svg').attributes('aria-hidden')).toBe('true');

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    (closeBtn.element as HTMLButtonElement).focus();
    expect(document.activeElement).toBe(closeBtn.element);

    await closeBtn.trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(document.activeElement).toBe(triggerBtn);
  });

  it('supports autoFocus on open, returns focus on Escape, and does not steal focus on outside click', async () => {
    const outsideBtn = document.createElement('button');
    outsideBtn.textContent = '外部控件';
    document.body.appendChild(outsideBtn);

    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '表单卡片',
        autoFocus: true,
        returnFocus: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'trigger-btn' }, '编辑'),
        content: () => h('input', { type: 'text', class: 'popover-input' }),
      },
    });

    const triggerBtn = wrapper.find('.trigger-btn').element as HTMLButtonElement;
    const inputEl = wrapper.find('.popover-input').element as HTMLInputElement;
    const popup = wrapper.find('.pl-popup');

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);
    expect(document.activeElement).toBe(inputEl);

    // Escape while focused inside popover returns focus to trigger
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(document.activeElement).toBe(triggerBtn);

    // Reopen, then click outside button -> must NOT steal focus back to trigger
    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    expect(document.activeElement).toBe(inputEl);

    outsideBtn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    outsideBtn.focus();
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(document.activeElement).toBe(outsideBtn);
  });

  it('supports asChild without adding wrapper spans and preserves child click handlers', async () => {
    const onChildClick = vi.fn();
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '无包裹卡片',
        content: '内容',
        asChild: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', {
          type: 'button',
          class: 'direct-btn',
          onClick: onChildClick,
        }, '直接子元素'),
      },
    });

    expect(wrapper.find('.pl-popup__reference').exists()).toBe(false);
    expect(wrapper.find('.pl-popover__trigger').exists()).toBe(false);

    const btn = wrapper.find('button.direct-btn');
    const popup = wrapper.find('.pl-popup');
    const panel = wrapper.find('.pl-popover__panel');

    expect(btn.exists()).toBe(true);
    expect(btn.attributes('aria-controls')).toBe(panel.attributes('id'));
    expect(btn.attributes('aria-expanded')).toBe('false');
    expect(popup.isVisible()).toBe(false);

    await btn.trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);
    expect(btn.attributes('aria-expanded')).toBe('true');
    expect(onChildClick).toHaveBeenCalledTimes(1);
  });

  it('teleports popover into document.body by default', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '传送标题',
        content: '传送至 body',
      },
      slots: {
        default: () => h('button', { type: 'button' }, '传送触发'),
      },
    });

    const teleportedPanel = document.body.querySelector('.pl-popover__panel');
    expect(teleportedPanel).not.toBeNull();
    expect(teleportedPanel?.textContent).toContain('传送至 body');

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    const popupEl = document.body.querySelector('.pl-popup') as HTMLElement | null;
    expect(popupEl).not.toBeNull();
    expect(getComputedStyle(popupEl!).display).not.toBe('none');
  });

  it('destroys popover DOM when destroyOnClose is true and syncs aria-controls', async () => {
    const wrapper = mountAttached(PlPopover, {
      props: {
        title: '销毁卡片',
        content: '内容',
        destroyOnClose: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    const btn = wrapper.find('button');
    expect(wrapper.find('.pl-popover__panel').exists()).toBe(false);
    expect(btn.attributes('aria-controls')).toBeUndefined();

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    const panel = wrapper.find('.pl-popover__panel');
    expect(panel.exists()).toBe(true);
    expect(btn.attributes('aria-controls')).toBe(panel.attributes('id'));
  });
});

describe('PlPopoverGroup', () => {
  it('propagates group defaults and allows child overrides', () => {
    const wrapper = mountAttached(PlPopoverGroup, {
      props: {
        variant: 'secondary',
        size: 'small',
        placement: 'top',
        showArrow: false,
        showClose: true,
        width: 280,
      },
      slots: {
        default: () => [
          h(
            PlPopover,
            { title: '继承组配置', content: 'A', teleported: false },
            { default: () => h('button', { type: 'button' }, 'A') },
          ),
          h(
            PlPopover,
            {
              title: '子项覆盖',
              content: 'B',
              variant: 'destructive',
              size: 'large',
              showArrow: true,
              showClose: false,
              width: 320,
              teleported: false,
            },
            { default: () => h('button', { type: 'button' }, 'B') },
          ),
        ],
      },
    });

    const panels = wrapper.findAll('.pl-popover__panel');
    expect(panels[0].attributes('id')).not.toBe(panels[1].attributes('id'));

    const popups = wrapper.findAll('.pl-popup');
    expect(popups).toHaveLength(2);

    expect(popups[0].classes()).toContain('pl-popover--secondary');
    expect(popups[0].classes()).toContain('pl-popover--small');
    expect(popups[0].attributes('style')).toContain('--pl-popover-width: 280px');
    expect(popups[0].find('.pl-popup__arrow').exists()).toBe(false);
    expect(popups[0].find('.pl-popover__close').exists()).toBe(true);

    expect(popups[1].classes()).toContain('pl-popover--destructive');
    expect(popups[1].classes()).toContain('pl-popover--large');
    expect(popups[1].attributes('style')).toContain('--pl-popover-width: 320px');
    expect(popups[1].find('.pl-popup__arrow').exists()).toBe(true);
    expect(popups[1].find('.pl-popover__close').exists()).toBe(false);
  });

  it('propagates group disabled state while allowing child override', async () => {
    const wrapper = mountAttached(PlPopoverGroup, {
      props: {
        disabled: true,
      },
      slots: {
        default: () => [
          h(
            PlPopover,
            { title: '随组禁用', content: 'A', teleported: false },
            { default: () => h('button', { type: 'button' }, '禁用') },
          ),
          h(
            PlPopover,
            { title: '单独启用', content: 'B', disabled: false, teleported: false },
            { default: () => h('button', { type: 'button' }, '启用') },
          ),
        ],
      },
    });

    const refs = wrapper.findAll('.pl-popup__reference');
    const popups = wrapper.findAll('.pl-popup');

    await refs[0].trigger('click');
    await nextTick();
    expect(popups[0].isVisible()).toBe(false);

    await refs[1].trigger('click');
    await nextTick();
    expect(popups[1].isVisible()).toBe(true);
  });

  it('exclusively closes previous popover when opening another in the same group, and allows multiple when exclusive=false', async () => {
    const exclusiveWrapper = mountAttached(PlPopoverGroup, {
      props: {
        closeOnClickOutside: false,
      },
      slots: {
        default: () => [
          h(
            PlPopover,
            { title: '卡片一', content: 'A', teleported: false },
            { default: () => h('button', { type: 'button' }, '一') },
          ),
          h(
            PlPopover,
            { title: '卡片二', content: 'B', teleported: false },
            { default: () => h('button', { type: 'button' }, '二') },
          ),
        ],
      },
    });

    const refs = exclusiveWrapper.findAll('.pl-popup__reference');
    const popups = exclusiveWrapper.findAll('.pl-popup');

    await refs[0].trigger('click');
    await nextTick();
    expect(popups[0].isVisible()).toBe(true);
    expect(popups[1].isVisible()).toBe(false);

    await refs[1].trigger('click');
    await nextTick();
    expect(popups[0].isVisible()).toBe(false);
    expect(popups[1].isVisible()).toBe(true);

    // Non-exclusive group allows multiple open simultaneously
    const multiWrapper = mountAttached(PlPopoverGroup, {
      props: {
        exclusive: false,
        closeOnClickOutside: false,
      },
      slots: {
        default: () => [
          h(
            PlPopover,
            { title: '并行一', content: 'A', teleported: false },
            { default: () => h('button', { type: 'button' }, '一') },
          ),
          h(
            PlPopover,
            { title: '并行二', content: 'B', teleported: false },
            { default: () => h('button', { type: 'button' }, '二') },
          ),
        ],
      },
    });

    const multiRefs = multiWrapper.findAll('.pl-popup__reference');
    const multiPopups = multiWrapper.findAll('.pl-popup');

    await multiRefs[0].trigger('click');
    await multiRefs[1].trigger('click');
    await nextTick();
    expect(multiPopups[0].isVisible()).toBe(true);
    expect(multiPopups[1].isVisible()).toBe(true);
  });
});
