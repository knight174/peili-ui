/* eslint-disable vue/one-component-per-file */
import { describe, expect, it } from 'vitest';
import { defineComponent } from 'vue';
import { mount } from '@vue/test-utils';
import PlCard from './card.vue';
import PlCardGroup from './card-group.vue';
import type { CardShadow, CardSize, CardVariant } from './props';

describe('PlCard', () => {
  it('renders semantic <article> with header, body, footer, and cover regions', () => {
    const wrapper = mount(PlCard, {
      props: { title: '季度报表', subtitle: '2026 Q4 汇总', divided: true },
      slots: {
        cover: '<img src="/cover.png" alt="报表封面" />',
        extra: '<button type="button">导出</button>',
        default: '<p>总营收环比增长 18%</p>',
        footer: '<button type="button">查看详情</button>',
      },
    });

    expect(wrapper.element.tagName).toBe('ARTICLE');
    expect(wrapper.classes()).toContain('pl-card');
    expect(wrapper.classes()).toContain('pl-card--divided');
    expect(wrapper.find('.pl-card__cover img').exists()).toBe(true);
    expect(wrapper.find('header.pl-card__header').exists()).toBe(true);
    expect(wrapper.find('h3.pl-card__title').text()).toBe('季度报表');
    expect(wrapper.find('.pl-card__subtitle').text()).toBe('2026 Q4 汇总');
    expect(wrapper.find('.pl-card__extra button').text()).toBe('导出');
    expect(wrapper.find('.pl-card__body p').text()).toBe('总营收环比增长 18%');
    expect(wrapper.find('footer.pl-card__footer button').text()).toBe('查看详情');
  });

  it('supports variants, sizes, shadows, layouts, and selected state', () => {
    const variants: CardVariant[] = [
      'default',
      'secondary',
      'outline',
      'ghost',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    const sizes: CardSize[] = ['xs', 'small', 'default', 'large'];
    const shadows: CardShadow[] = ['never', 'hover', 'always'];

    variants.forEach(variant => {
      const w = mount(PlCard, { props: { variant } });
      expect(w.classes()).toContain(`pl-card--${variant}`);
    });

    sizes.forEach(size => {
      const w = mount(PlCard, { props: { size } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-card--${size}`);
      }
    });

    shadows.forEach(shadow => {
      const w = mount(PlCard, { props: { shadow } });
      expect(w.classes()).toContain(`pl-card--shadow-${shadow}`);
    });

    const responsive = mount(PlCard, {
      props: { layout: 'responsive', selected: true, bordered: false },
    });
    expect(responsive.classes()).toContain('pl-card--layout-responsive');
    expect(responsive.classes()).toContain('pl-card--selected');
    expect(responsive.classes()).toContain('pl-card--borderless');
  });

  it('supports single-destination link, stretched-link, asChild, and disabled/loading guards', async () => {
    const simpleLink = mount(PlCard, {
      props: { href: 'https://example.com', target: '_blank', title: '快速上手' },
      slots: { default: '了解基础安装步骤' },
    });
    expect(simpleLink.element.tagName).toBe('A');
    expect(simpleLink.attributes('href')).toBe('https://example.com');
    expect(simpleLink.attributes('rel')).toBe('noopener noreferrer');

    const stretched = mount(PlCard, {
      props: { href: '/docs/card', title: '卡片指南' },
      slots: {
        default: '带独立底部操作的整卡链接',
        footer: '<button type="button">收藏</button>',
      },
    });
    expect(stretched.element.tagName).toBe('ARTICLE');
    const link = stretched.find('a.pl-card__link');
    expect(link.exists()).toBe(true);
    expect(link.attributes('href')).toBe('/docs/card');

    const blocked = mount(PlCard, {
      props: { clickable: true, disabled: true, loading: true },
      slots: { default: '内容' },
    });
    expect(blocked.attributes('aria-disabled')).toBe('true');
    expect(blocked.attributes('aria-busy')).toBe('true');
    expect(blocked.find('.pl-card__spinner').exists()).toBe(true);
    await blocked.trigger('click');
    expect(blocked.emitted('click')).toBeUndefined();

    const asChild = mount(PlCard, {
      props: { asChild: true, variant: 'secondary' },
      slots: { default: '<section data-custom="1">自定义容器</section>' },
    });
    expect(asChild.element.tagName).toBe('SECTION');
    expect(asChild.classes()).toContain('pl-card');
    expect(asChild.classes()).toContain('pl-card--secondary');
  });

  it('inherits group props in PlCardGroup and allows child overrides', () => {
    const Host = defineComponent({
      components: { PlCard, PlCardGroup },
      template: `
        <PlCardGroup :columns="3" variant="secondary" size="small" shadow="hover" align-rows>
          <PlCard title="卡片一">内容一</PlCard>
          <PlCard title="卡片二" variant="primary" size="large">内容二</PlCard>
        </PlCardGroup>
      `,
    });

    const wrapper = mount(Host);
    const group = wrapper.find('.pl-card-group');
    expect(group.classes()).toContain('pl-card-group--align-rows');
    expect(group.attributes('style')).toContain('repeat(3, minmax(0, 1fr))');

    const cards = wrapper.findAll('.pl-card');
    expect(cards[0].classes()).toContain('pl-card--secondary');
    expect(cards[0].classes()).toContain('pl-card--small');
    expect(cards[0].classes()).toContain('pl-card--shadow-hover');
    expect(cards[1].classes()).toContain('pl-card--primary');
    expect(cards[1].classes()).toContain('pl-card--large');
  });
});
