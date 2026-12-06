import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import PlEmpty from './empty.vue';
import type { EmptyPreset, EmptySize, EmptySurface, EmptyVariant } from './props';

describe('PlEmpty', () => {
  it('renders default illustration and fallback description', () => {
    const wrapper = mount(PlEmpty);
    expect(wrapper.classes()).toContain('pl-empty');
    expect(wrapper.classes()).toContain('pl-empty--block');
    expect(wrapper.find('.pl-empty__illustration').attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('.pl-empty__description').text()).toBe('暂无数据');
  });

  it('renders all presets, variants, surfaces, sizes, and layouts', () => {
    const presets: EmptyPreset[] = ['default', 'search', 'network', 'permission', 'simple'];
    const variants: EmptyVariant[] = [
      'default',
      'secondary',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    const surfaces: EmptySurface[] = ['plain', 'card', 'dashed'];
    const sizes: EmptySize[] = ['xs', 'small', 'default', 'large'];

    presets.forEach(preset => {
      const w = mount(PlEmpty, { props: { preset } });
      expect(w.find('.pl-empty__illustration').exists()).toBe(true);
    });

    variants.forEach(variant => {
      const w = mount(PlEmpty, { props: { variant } });
      expect(w.classes()).toContain(`pl-empty--${variant}`);
    });

    surfaces.forEach(surface => {
      const w = mount(PlEmpty, { props: { surface } });
      expect(w.classes()).toContain(`pl-empty--${surface}`);
    });

    sizes.forEach(size => {
      const w = mount(PlEmpty, { props: { size } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-empty--${size}`);
      }
    });

    const horizontal = mount(PlEmpty, {
      props: { layout: 'horizontal', block: false, title: '没有匹配结果', description: '换个关键词试试' },
    });
    expect(horizontal.classes()).toContain('pl-empty--horizontal');
    expect(horizontal.classes()).not.toContain('pl-empty--block');
    expect(horizontal.find('.pl-empty__title').text()).toBe('没有匹配结果');
    expect(horizontal.find('.pl-empty__description').text()).toBe('换个关键词试试');
  });

  it('supports custom image, icon, slots, loading state, and a11y role', () => {
    const imageWrapper = mount(PlEmpty, {
      props: { image: 'https://example.com/empty.svg', imageAlt: '空插画', imageSize: 96 },
    });
    const img = imageWrapper.find('.pl-empty__image');
    expect(img.attributes('src')).toBe('https://example.com/empty.svg');
    expect(img.attributes('alt')).toBe('空插画');
    expect(imageWrapper.find('.pl-empty__media').attributes('style')).toContain('96px');

    const iconWrapper = mount(PlEmpty, {
      props: { icon: 'search', role: 'status', as: 'section' },
      slots: {
        title: '<strong>无权限访问</strong>',
        default: '<button type="button">申请权限</button>',
        extra: '<button type="button">返回首页</button>',
      },
    });
    expect(iconWrapper.element.tagName).toBe('SECTION');
    expect(iconWrapper.attributes('role')).toBe('status');
    expect(iconWrapper.find('.pl-empty__icon').exists()).toBe(true);
    expect(iconWrapper.find('.pl-empty__title strong').text()).toBe('无权限访问');
    expect(iconWrapper.findAll('.pl-empty__actions button')).toHaveLength(2);

    const loadingWrapper = mount(PlEmpty, {
      props: { loading: true, role: 'status' },
    });
    expect(loadingWrapper.attributes('aria-busy')).toBe('true');
    expect(loadingWrapper.attributes('role')).toBeUndefined();
    expect(loadingWrapper.find('.pl-empty__spinner').exists()).toBe(true);
  });
});
