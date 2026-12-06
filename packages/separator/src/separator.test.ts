import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import PlSeparator from './separator.vue';
import type { SeparatorLineStyle, SeparatorSize, SeparatorVariant } from './props';

describe('PlSeparator', () => {
  it('renders native semantic <hr> by default without redundant ARIA', () => {
    const wrapper = mount(PlSeparator);
    expect(wrapper.element.tagName).toBe('HR');
    expect(wrapper.classes()).toContain('pl-separator');
    expect(wrapper.classes()).toContain('pl-separator--horizontal');
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('aria-orientation')).toBeUndefined();
  });

  it('renders vertical separator with explicit role and aria-orientation', () => {
    const wrapper = mount(PlSeparator, {
      props: { orientation: 'vertical' },
    });
    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toContain('pl-separator--vertical');
    expect(wrapper.attributes('role')).toBe('separator');
    expect(wrapper.attributes('aria-orientation')).toBe('vertical');
  });

  it('renders horizontal separator with label and alignment placements', () => {
    const wrapper = mount(PlSeparator, {
      props: { label: '基础信息', labelPlacement: 'start' },
    });
    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.attributes('role')).toBe('separator');
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');
    expect(wrapper.classes()).toContain('pl-separator--with-label');
    expect(wrapper.classes()).toContain('pl-separator--label-start');
    expect(wrapper.find('.pl-separator__label').text()).toBe('基础信息');

    const slotWrapper = mount(PlSeparator, {
      props: { labelPlacement: 'end' },
      slots: { default: '<span>更多选项</span>' },
    });
    expect(slotWrapper.classes()).toContain('pl-separator--label-end');
    expect(slotWrapper.find('.pl-separator__label span').text()).toBe('更多选项');
  });

  it('hides decorative separator from assistive technologies', () => {
    const wrapper = mount(PlSeparator, {
      props: { decorative: true, orientation: 'vertical' },
    });
    expect(wrapper.attributes('role')).toBe('none');
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('aria-orientation')).toBeUndefined();
  });

  it('applies variants, line styles, sizes, inset, and custom tag', () => {
    const variants: SeparatorVariant[] = [
      'default',
      'muted',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    const lineStyles: SeparatorLineStyle[] = ['solid', 'dashed', 'dotted'];
    const sizes: SeparatorSize[] = ['xs', 'small', 'default', 'large'];

    variants.forEach(variant => {
      const w = mount(PlSeparator, { props: { variant } });
      expect(w.classes()).toContain(`pl-separator--${variant}`);
    });

    lineStyles.forEach(lineStyle => {
      const w = mount(PlSeparator, { props: { lineStyle } });
      expect(w.classes()).toContain(`pl-separator--${lineStyle}`);
    });

    sizes.forEach(size => {
      const w = mount(PlSeparator, { props: { size } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-separator--${size}`);
      }
    });

    const insetCustom = mount(PlSeparator, {
      props: { inset: true, as: 'div' },
    });
    expect(insetCustom.element.tagName).toBe('DIV');
    expect(insetCustom.classes()).toContain('pl-separator--inset');
    expect(insetCustom.attributes('role')).toBe('separator');
  });
});
