import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import PlBadge from './badge.vue';
import type { BadgeAppearance, BadgePlacement, BadgeSize, BadgeVariant } from './props';

describe('PlBadge', () => {
  it('renders overlay counter badge with max cap and zero visibility control', async () => {
    const wrapper = mount(PlBadge, {
      props: { value: 120, max: 99 },
      slots: { default: '<button type="button">消息</button>' },
    });

    expect(wrapper.classes()).toContain('pl-badge');
    expect(wrapper.classes()).toContain('pl-badge--overlay');
    expect(wrapper.find('.pl-badge__indicator').text()).toBe('99+');
    expect(wrapper.vm.displayValue()).toBe('99+');
    expect(wrapper.vm.isVisible()).toBe(true);

    await wrapper.setProps({ value: 0, showZero: false });
    expect(wrapper.find('.pl-badge__indicator').exists()).toBe(false);
    expect(wrapper.vm.isVisible()).toBe(false);

    await wrapper.setProps({ showZero: true });
    expect(wrapper.find('.pl-badge__indicator').text()).toBe('0');
  });

  it('supports dot, hidden, placement, offset, and processing props', () => {
    const placements: BadgePlacement[] = ['top-end', 'top-start', 'bottom-end', 'bottom-start'];
    placements.forEach(placement => {
      const w = mount(PlBadge, {
        props: { dot: true, placement, offset: [4, -2], processing: true },
        slots: { default: '<span>目标</span>' },
      });
      const indicator = w.find('.pl-badge__indicator');
      expect(indicator.classes()).toContain(`pl-badge__indicator--${placement}`);
      expect(indicator.classes()).toContain('pl-badge__indicator--dot');
      expect(indicator.classes()).toContain('pl-badge__indicator--processing');
      expect(indicator.attributes('aria-hidden')).toBe('true');
      expect(indicator.attributes('style')).toContain('--pl-badge-offset-inline: 4px');
      expect(indicator.attributes('style')).toContain('--pl-badge-offset-block: -2px');
    });

    const hiddenWrapper = mount(PlBadge, {
      props: { value: 8, hidden: true },
      slots: { default: '<span>目标</span>' },
    });
    expect(hiddenWrapper.find('.pl-badge__indicator').exists()).toBe(false);
  });

  it('supports standalone badge and status dot modes', () => {
    const standalone = mount(PlBadge, {
      props: { value: 'NEW', variant: 'primary', appearance: 'soft' },
    });
    expect(standalone.classes()).toContain('pl-badge--standalone');
    expect(standalone.classes()).toContain('pl-badge--primary');
    expect(standalone.classes()).toContain('pl-badge--soft');
    expect(standalone.find('.pl-badge__indicator').text()).toBe('NEW');

    const status = mount(PlBadge, {
      props: { status: 'success', text: '运行中', processing: true },
    });
    expect(status.classes()).toContain('pl-badge--status');
    expect(status.classes()).toContain('pl-badge--success');
    expect(status.find('.pl-badge__status-dot').classes()).toContain(
      'pl-badge__status-dot--processing',
    );
    expect(status.find('.pl-badge__status-text').text()).toBe('运行中');
  });

  it('applies all semantic variants, appearances, sizes, and a11y attributes', () => {
    const variants: BadgeVariant[] = [
      'default',
      'secondary',
      'inverted',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    const appearances: BadgeAppearance[] = ['solid', 'soft', 'outline'];
    const sizes: BadgeSize[] = ['xs', 'small', 'default', 'large'];

    variants.forEach(variant => {
      const w = mount(PlBadge, { props: { value: 3, variant } });
      expect(w.classes()).toContain(`pl-badge--${variant}`);
    });

    appearances.forEach(appearance => {
      const w = mount(PlBadge, { props: { value: 3, appearance } });
      expect(w.classes()).toContain(`pl-badge--${appearance}`);
    });

    sizes.forEach(size => {
      const w = mount(PlBadge, { props: { value: 3, size } });
      if (size === 'default') {
        expect(w.classes()).not.toContain('pl-badge--default-size');
      } else {
        expect(w.classes()).toContain(`pl-badge--${size}`);
      }
    });

    const liveBadge = mount(PlBadge, {
      props: { dot: true, ariaLabel: '有未读提醒', live: 'polite', as: 'div' },
      slots: { default: '<span>收件箱</span>' },
    });
    expect(liveBadge.element.tagName).toBe('DIV');
    const indicator = liveBadge.find('.pl-badge__indicator');
    expect(indicator.attributes('role')).toBe('img');
    expect(indicator.attributes('aria-label')).toBe('有未读提醒');
    expect(indicator.attributes('aria-live')).toBe('polite');
    expect(indicator.attributes('aria-atomic')).toBe('true');
  });

  it('renders custom content and text slots', () => {
    const wrapper = mount(PlBadge, {
      slots: {
        default: '<span>通知</span>',
        content: '<em>HOT</em>',
      },
    });
    expect(wrapper.find('.pl-badge__indicator em').text()).toBe('HOT');

    const statusSlot = mount(PlBadge, {
      props: { status: 'warning' },
      slots: {
        text: '<strong>待同步</strong>',
      },
    });
    expect(statusSlot.find('.pl-badge__status-text strong').text()).toBe('待同步');
  });
});
