import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import PlSkeleton from './skeleton.vue';
import PlSkeletonItem from './skeleton-item.vue';
import type {
  SkeletonAnimation,
  SkeletonItemVariant,
  SkeletonSize,
  SkeletonVariant,
} from './props';

describe('PlSkeleton', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders default preset skeleton when loading and switches to default slot when loaded', async () => {
    const wrapper = mount(PlSkeleton, {
      props: { loading: true, rows: 3, avatar: true },
      slots: {
        default: '<p class="real-content">真实文章内容</p>',
      },
    });

    expect(wrapper.classes()).toContain('pl-skeleton');
    expect(wrapper.classes()).toContain('pl-skeleton--block');
    expect(wrapper.classes()).toContain('pl-skeleton--loading');
    expect(wrapper.find('.real-content').exists()).toBe(false);
    expect(wrapper.find('.pl-skeleton__list').attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('.pl-skeleton-item--avatar').exists()).toBe(true);
    expect(wrapper.find('.pl-skeleton-item--title').exists()).toBe(true);

    const textRows = wrapper.findAll('.pl-skeleton-item--text');
    expect(textRows).toHaveLength(3);
    expect(textRows[2].attributes('style')).toContain('62%');

    await wrapper.setProps({ loading: false });
    expect(wrapper.find('.real-content').text()).toBe('真实文章内容');
    expect(wrapper.find('.pl-skeleton__list').exists()).toBe(false);
  });

  it('supports variants, sizes, animations, count, and round corners', () => {
    const variants: SkeletonVariant[] = ['default', 'secondary', 'card'];
    const sizes: SkeletonSize[] = ['xs', 'small', 'default', 'large'];
    const animations: SkeletonAnimation[] = ['wave', 'pulse', 'none'];

    variants.forEach(variant => {
      const w = mount(PlSkeleton, { props: { variant } });
      expect(w.classes()).toContain(`pl-skeleton--${variant}`);
    });

    sizes.forEach(size => {
      const w = mount(PlSkeleton, { props: { size } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-skeleton--${size}`);
      }
    });

    animations.forEach(animation => {
      const w = mount(PlSkeleton, { props: { animation } });
      expect(w.find(`.pl-skeleton-item--anim-${animation}`).exists()).toBe(true);
    });

    const multi = mount(PlSkeleton, {
      props: { count: 3, round: true, animated: false, avatar: true, avatarShape: 'square' },
    });
    expect(multi.findAll('.pl-skeleton__group')).toHaveLength(3);
    expect(multi.find('.pl-skeleton-item--round').exists()).toBe(true);
    expect(multi.find('.pl-skeleton-item--anim-none').exists()).toBe(true);
    expect(multi.find('.pl-skeleton__avatar-square').exists()).toBe(true);
  });

  it('passes context to custom template PlSkeletonItem children and supports standalone items', () => {
    const wrapper = mount(PlSkeleton, {
      props: { size: 'large', animation: 'pulse', round: true, count: 2 },
      slots: {
        template: ({ index }: { index: number }) => h(
          'div',
          { class: 'custom-card', 'data-index': index },
          [
            h(PlSkeletonItem, { variant: 'image', aspectRatio: '16 / 9' }),
            h(PlSkeletonItem, { variant: 'button' }),
            h(PlSkeletonItem, { variant: 'text', animation: 'none' }),
          ],
        ),
      },
    });

    const cards = wrapper.findAll('.custom-card');
    expect(cards).toHaveLength(2);
    expect(cards[1].attributes('data-index')).toBe('1');

    const imgItem = wrapper.find('.pl-skeleton-item--image');
    expect(imgItem.classes()).toContain('pl-skeleton-item--large');
    expect(imgItem.classes()).toContain('pl-skeleton-item--anim-pulse');
    expect(imgItem.classes()).toContain('pl-skeleton-item--round');
    expect(imgItem.attributes('style')).toContain('16 / 9');
    expect(imgItem.find('.pl-skeleton-item__image-icon').exists()).toBe(true);

    // Child override takes precedence over parent context
    const textItem = wrapper.find('.pl-skeleton-item--text');
    expect(textItem.classes()).toContain('pl-skeleton-item--anim-none');

    const allVariants: SkeletonItemVariant[] = [
      'text',
      'title',
      'rect',
      'circle',
      'image',
      'button',
      'avatar',
      'caption',
    ];
    allVariants.forEach(variant => {
      const standalone = mount(PlSkeletonItem, {
        props: { variant, width: 120, height: '24px' },
      });
      expect(standalone.classes()).toContain(`pl-skeleton-item--${variant}`);
      expect(standalone.attributes('aria-hidden')).toBe('true');
      expect(standalone.attributes('style')).toContain('120px');
      expect(standalone.attributes('style')).toContain('24px');
    });
  });

  it('delays showing skeleton with throttle to avoid flicker on fast loads', async () => {
    vi.useFakeTimers();

    const wrapper = mount(PlSkeleton, {
      props: { loading: true, throttle: 200 },
      slots: { default: '<div class="loaded">Done</div>' },
    });

    // Initially neither skeleton nor loaded content is shown during throttle window
    expect(wrapper.find('.pl-skeleton__list').exists()).toBe(false);
    expect(wrapper.find('.loaded').exists()).toBe(false);

    vi.advanceTimersByTime(199);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.pl-skeleton__list').exists()).toBe(false);

    vi.advanceTimersByTime(1);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.pl-skeleton__list').exists()).toBe(true);

    // Fast resolution before throttle expires
    await wrapper.setProps({ loading: false });
    expect(wrapper.find('.loaded').exists()).toBe(true);
    await wrapper.setProps({ loading: true });
    vi.advanceTimersByTime(100);
    await wrapper.setProps({ loading: false });
    vi.advanceTimersByTime(200);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.pl-skeleton__list').exists()).toBe(false);
    expect(wrapper.find('.loaded').exists()).toBe(true);
  });

  it('supports optional accessible loadingLabel, polymorphic tag, and expose API', () => {
    const wrapper = mount(PlSkeleton, {
      props: { loading: true, loadingLabel: '正在加载列表数据', as: 'section' },
    });

    expect(wrapper.element.tagName).toBe('SECTION');
    const sr = wrapper.find('.pl-skeleton__sr-only');
    expect(sr.exists()).toBe(true);
    expect(sr.attributes('role')).toBe('status');
    expect(sr.text()).toBe('正在加载列表数据');

    const exposed = wrapper.vm as unknown as {
      el: () => HTMLElement | undefined;
      isLoading: () => boolean;
    };
    expect(exposed.el()).toBe(wrapper.element);
    expect(exposed.isLoading()).toBe(true);
  });
});
