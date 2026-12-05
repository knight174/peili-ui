import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import { resetOverlayStack } from '@peili-ui/shared';
import PlTooltip from './tooltip.vue';
import PlTooltipGroup from './tooltip-group.vue';
import type { TooltipSize, TooltipVariant } from './props';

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

describe('PlTooltip', () => {
  it('renders tooltip with defaults and binds aria-describedby directly on single trigger element', () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '保存当前修改',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '保存'),
      },
    });

    const triggerBtn = wrapper.find('button');
    const tooltip = wrapper.find('[role="tooltip"]');
    const popup = wrapper.find('.pl-popup');

    expect(triggerBtn.exists()).toBe(true);
    expect(tooltip.exists()).toBe(true);
    expect(tooltip.attributes('id')).toMatch(/^pl-tooltip-\d+$/);
    expect(triggerBtn.attributes('aria-describedby')).toBe(tooltip.attributes('id'));
    expect(triggerBtn.attributes('aria-expanded')).toBeUndefined();
    expect(tooltip.text()).toBe('保存当前修改');

    expect(popup.classes()).toContain('pl-tooltip');
    expect(popup.classes()).toContain('pl-tooltip--default');
    expect(popup.classes()).not.toContain('pl-tooltip--xs');
    expect(wrapper.find('.pl-popup__arrow').attributes('aria-hidden')).toBe('true');
  });

  it('skips redundant aria-describedby when tooltip text repeats trigger accessible name', () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '加粗',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', 'aria-label': '加粗' }, 'B'),
      },
    });

    expect(wrapper.find('button').attributes('aria-describedby')).toBeUndefined();
  });

  it('does not override author-provided aria-describedby on trigger', () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '额外说明',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', 'aria-describedby': 'custom-help' }, '操作'),
      },
    });

    expect(wrapper.find('button').attributes('aria-describedby')).toBe('custom-help');
  });

  it('wraps plain text triggers in focusable span with aria-describedby', () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '名词解释',
        teleported: false,
      },
      slots: {
        default: () => '术语',
      },
    });

    const triggerSpan = wrapper.find('.pl-tooltip__trigger');
    const tooltip = wrapper.find('[role="tooltip"]');

    expect(triggerSpan.exists()).toBe(true);
    expect(triggerSpan.attributes('tabindex')).toBe('0');
    expect(triggerSpan.attributes('aria-describedby')).toBe(tooltip.attributes('id'));
  });

  it.each<TooltipVariant>([
    'default',
    'outline',
    'primary',
    'destructive',
    'success',
    'warning',
    'info',
  ])('applies variant class for %s', (variant) => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '提示',
        variant,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    expect(wrapper.find('.pl-popup').classes()).toContain(`pl-tooltip--${variant}`);
  });

  it.each<TooltipSize>(['xs', 'small', 'large'])('applies size class for %s', (size) => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '提示',
        size,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    expect(wrapper.find('.pl-popup').classes()).toContain(`pl-tooltip--${size}`);
  });

  it('opens on hover/focus, stays open when hovering tooltip content, and dismisses on Escape', async () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '可悬停提示',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '按钮'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    expect(popup.isVisible()).toBe(false);

    await reference.trigger('mouseenter');
    await nextTick();
    expect(popup.isVisible()).toBe(true);
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([true]);
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);

    // Moving pointer from reference into tooltip keeps it open (WCAG 1.4.13 Hoverable)
    await reference.trigger('mouseleave');
    await popup.trigger('mouseenter');
    vi.advanceTimersByTime(300);
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    // Pressing Escape dismisses tooltip without moving focus/pointer (WCAG 1.4.13 Dismissible)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(wrapper.emitted('visible-change')?.[1]).toEqual([false]);

    // Focus opens tooltip
    await reference.trigger('focusin');
    await nextTick();
    expect(popup.isVisible()).toBe(true);
  });

  it('respects openDelay and closeDelay', async () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '延迟提示',
        openDelay: 300,
        closeDelay: 200,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '按钮'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    await reference.trigger('mouseenter');
    vi.advanceTimersByTime(200);
    await nextTick();
    expect(popup.isVisible()).toBe(false);

    vi.advanceTimersByTime(100);
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    await reference.trigger('mouseleave');
    vi.advanceTimersByTime(150);
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    vi.advanceTimersByTime(50);
    await nextTick();
    expect(popup.isVisible()).toBe(false);
  });

  it('uses aria-expanded for click-triggered toggletips and syncs open state', async () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '字段填写规范',
        trigger: 'click',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', 'aria-label': '帮助' }, '?'),
      },
    });

    const btn = wrapper.find('button');
    const popup = wrapper.find('.pl-popup');

    expect(btn.attributes('aria-expanded')).toBe('false');
    expect(btn.attributes('aria-describedby')).toBeUndefined();

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(true);
    expect(btn.attributes('aria-expanded')).toBe('true');

    await wrapper.find('.pl-popup__reference').trigger('click');
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(btn.attributes('aria-expanded')).toBe('false');
  });

  it('supports controlled v-model:visible and expose methods', async () => {
    const visible = ref(false);
    const Host = defineComponent({
      setup() {
        const tooltipRef = ref<InstanceType<typeof PlTooltip>>();
        return { visible, tooltipRef };
      },
      render() {
        return h(
          PlTooltip,
          {
            ref: 'tooltipRef',
            visible: this.visible,
            'onUpdate:visible': (val: boolean) => {
              this.visible = val;
            },
            trigger: 'manual',
            content: '受控提示',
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

    wrapper.vm.tooltipRef?.close();
    await nextTick();
    expect(visible.value).toBe(false);
    expect(popup.isVisible()).toBe(false);

    wrapper.vm.tooltipRef?.open();
    await nextTick();
    expect(visible.value).toBe(true);
    expect(popup.isVisible()).toBe(true);
  });

  it('prevents opening when disabled or content is empty, and closes when disabled becomes true', async () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '有效提示',
        disabled: false,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '按钮'),
      },
    });

    const reference = wrapper.find('.pl-popup__reference');
    const popup = wrapper.find('.pl-popup');

    await reference.trigger('mouseenter');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    // Turning disabled on while open closes the tooltip and removes aria-describedby
    await wrapper.setProps({ disabled: true });
    await nextTick();
    expect(popup.isVisible()).toBe(false);
    expect(wrapper.find('button').attributes('aria-describedby')).toBeUndefined();

    // Empty content never opens and has no aria-describedby
    const emptyWrapper = mountAttached(PlTooltip, {
      props: {
        content: '   ',
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '空内容'),
      },
    });

    await emptyWrapper.find('.pl-popup__reference').trigger('mouseenter');
    await nextTick();
    expect(emptyWrapper.find('.pl-popup').isVisible()).toBe(false);
    expect(emptyWrapper.find('button').attributes('aria-describedby')).toBeUndefined();
  });

  it('renders prefix, content, and suffix slots and applies maxWidth and showArrow=false', () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '打开命令面板',
        showArrow: false,
        maxWidth: 320,
        interactive: false,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '命令'),
        prefix: () => h('span', { class: 'test-icon' }, '★'),
        suffix: () => h('kbd', { class: 'test-kbd' }, '⌘K'),
      },
    });

    expect(wrapper.find('.pl-popup__arrow').exists()).toBe(false);
    expect(wrapper.find('.pl-popup').classes()).toContain('pl-popup--non-interactive');
    expect(wrapper.find('.pl-popup').attributes('style')).toContain('--pl-tooltip-max-width: 320px');
    expect(wrapper.find('.pl-tooltip__prefix .test-icon').text()).toBe('★');
    expect(wrapper.find('.pl-tooltip__body').text()).toBe('打开命令面板');
    expect(wrapper.find('.pl-tooltip__suffix .test-kbd').text()).toBe('⌘K');
  });

  it('supports asChild without adding wrapper span and preserves child click handlers', async () => {
    const onChildClick = vi.fn();
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '无包裹提示',
        asChild: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'direct-btn', onClick: onChildClick }, '直接子元素'),
      },
    });

    expect(wrapper.find('.pl-popup__reference').exists()).toBe(false);
    expect(wrapper.find('.pl-tooltip__trigger').exists()).toBe(false);

    const btn = wrapper.find('button.direct-btn');
    const popup = wrapper.find('.pl-popup');
    const tooltip = wrapper.find('[role="tooltip"]');

    expect(btn.exists()).toBe(true);
    expect(btn.attributes('aria-describedby')).toBe(tooltip.attributes('id'));
    expect(popup.isVisible()).toBe(false);

    await btn.trigger('mouseenter');
    await nextTick();
    expect(popup.isVisible()).toBe(true);

    await btn.trigger('click');
    expect(onChildClick).toHaveBeenCalledTimes(1);
  });

  it('teleports tooltip into document.body by default', async () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '传送至 body',
      },
      slots: {
        default: () => h('button', { type: 'button' }, '传送触发'),
      },
    });

    const teleportedTooltip = document.body.querySelector('[role="tooltip"]');
    expect(teleportedTooltip).not.toBeNull();
    expect(teleportedTooltip?.textContent?.trim()).toBe('传送至 body');

    await wrapper.find('.pl-popup__reference').trigger('mouseenter');
    await nextTick();
    const popupEl = document.body.querySelector('.pl-popup') as HTMLElement | null;
    expect(popupEl).not.toBeNull();
    expect(getComputedStyle(popupEl!).display).not.toBe('none');
  });

  it('destroys tooltip DOM when destroyOnClose is true and syncs aria-describedby', async () => {
    const wrapper = mountAttached(PlTooltip, {
      props: {
        content: '销毁内容',
        destroyOnClose: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '触发'),
      },
    });

    const btn = wrapper.find('button');
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false);
    expect(btn.attributes('aria-describedby')).toBeUndefined();

    await wrapper.find('.pl-popup__reference').trigger('mouseenter');
    await nextTick();
    const tooltip = wrapper.find('[role="tooltip"]');
    expect(tooltip.exists()).toBe(true);
    expect(btn.attributes('aria-describedby')).toBe(tooltip.attributes('id'));
  });
});

describe('PlTooltipGroup', () => {
  it('propagates group defaults and allows child overrides', () => {
    const wrapper = mountAttached(PlTooltipGroup, {
      props: {
        variant: 'outline',
        size: 'small',
        placement: 'bottom',
        showArrow: false,
        maxWidth: 200,
        interactive: false,
      },
      slots: {
        default: () => [
          h(
            PlTooltip,
            { content: '继承组配置', teleported: false },
            { default: () => h('button', { type: 'button' }, 'A') },
          ),
          h(
            PlTooltip,
            {
              content: '子项覆盖',
              variant: 'destructive',
              size: 'large',
              showArrow: true,
              interactive: true,
              teleported: false,
            },
            { default: () => h('button', { type: 'button' }, 'B') },
          ),
        ],
      },
    });

    const tooltips = wrapper.findAll('[role="tooltip"]');
    expect(tooltips[0].attributes('id')).not.toBe(tooltips[1].attributes('id'));

    const popups = wrapper.findAll('.pl-popup');
    expect(popups).toHaveLength(2);

    expect(popups[0].classes()).toContain('pl-tooltip--outline');
    expect(popups[0].classes()).toContain('pl-tooltip--small');
    expect(popups[0].classes()).toContain('pl-popup--non-interactive');
    expect(popups[0].attributes('style')).toContain('--pl-tooltip-max-width: 200px');
    expect(popups[0].find('.pl-popup__arrow').exists()).toBe(false);

    expect(popups[1].classes()).toContain('pl-tooltip--destructive');
    expect(popups[1].classes()).toContain('pl-tooltip--large');
    expect(popups[1].classes()).not.toContain('pl-popup--non-interactive');
    expect(popups[1].find('.pl-popup__arrow').exists()).toBe(true);
  });

  it('propagates group disabled state while allowing child override', async () => {
    const wrapper = mountAttached(PlTooltipGroup, {
      props: {
        disabled: true,
      },
      slots: {
        default: () => [
          h(
            PlTooltip,
            { content: '随组禁用', teleported: false },
            { default: () => h('button', { type: 'button' }, '禁用') },
          ),
          h(
            PlTooltip,
            { content: '单独启用', disabled: false, teleported: false },
            { default: () => h('button', { type: 'button' }, '启用') },
          ),
        ],
      },
    });

    const refs = wrapper.findAll('.pl-popup__reference');
    const tooltips = wrapper.findAll('[role="tooltip"]');
    expect(tooltips[0].attributes('id')).not.toBe(tooltips[1].attributes('id'));

    const popups = wrapper.findAll('.pl-popup');

    await refs[0].trigger('mouseenter');
    await nextTick();
    expect(popups[0].isVisible()).toBe(false);

    await refs[1].trigger('mouseenter');
    await nextTick();
    expect(popups[1].isVisible()).toBe(true);
  });

  it('skips openDelay when rapidly switching between tooltips in the same group and closes previous tooltip', async () => {
    const wrapper = mountAttached(PlTooltipGroup, {
      props: {
        openDelay: 400,
        closeDelay: 0,
        skipDelayDuration: 300,
      },
      slots: {
        default: () => [
          h(
            PlTooltip,
            { content: '提示一', teleported: false },
            { default: () => h('button', { type: 'button', class: 'btn-1' }, '一') },
          ),
          h(
            PlTooltip,
            { content: '提示二', teleported: false },
            { default: () => h('button', { type: 'button', class: 'btn-2' }, '二') },
          ),
        ],
      },
    });

    const refs = wrapper.findAll('.pl-popup__reference');
    const tooltips = wrapper.findAll('[role="tooltip"]');
    expect(tooltips[0].attributes('id')).not.toBe(tooltips[1].attributes('id'));

    const popups = wrapper.findAll('.pl-popup');

    // First tooltip waits for full 400ms openDelay
    await refs[0].trigger('mouseenter');
    vi.advanceTimersByTime(300);
    await nextTick();
    expect(popups[0].isVisible()).toBe(false);

    vi.advanceTimersByTime(100);
    await nextTick();
    expect(popups[0].isVisible()).toBe(true);

    // Switching immediately to second tooltip opens it with 0ms delay and closes first
    await refs[1].trigger('mouseenter');
    await nextTick();
    expect(popups[1].isVisible()).toBe(true);
    expect(popups[0].isVisible()).toBe(false);

    // Leaving second tooltip and waiting past skipDelayDuration resets openDelay
    await refs[1].trigger('mouseleave');
    vi.advanceTimersByTime(50);
    await nextTick();
    expect(popups[1].isVisible()).toBe(false);

    vi.advanceTimersByTime(350);
    await nextTick();
    await refs[0].trigger('mouseenter');
    vi.advanceTimersByTime(200);
    await nextTick();
    expect(popups[0].isVisible()).toBe(false);

    vi.advanceTimersByTime(200);
    await nextTick();
    expect(popups[0].isVisible()).toBe(true);
  });
});
