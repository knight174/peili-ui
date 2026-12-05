/* eslint-disable vue/one-component-per-file */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick } from 'vue';
import PlIcon from './icon.vue';
import PlIconGroup from './icon-group.vue';
import {
  registerIcon,
  registerIcons,
  unregisterIcon,
  getIcon,
  hasIcon,
  getRegisteredIconNames,
} from './registry';

const CustomSvgComponent = defineComponent({
  name: 'CustomSvgComponent',
  setup() {
    return () => {
      const circle = h('circle', { cx: 8, cy: 8, r: 6 });
      return h('svg', { viewBox: '0 0 16 16', 'data-custom': 'true' }, [circle]);
    };
  },
});

const CustomLinkComponent = defineComponent({
  name: 'CustomLinkComponent',
  props: {
    to: { type: String, required: true },
  },
  setup(props, { attrs, slots }) {
    return () => h('a', { ...attrs, 'data-to': props.to }, slots.default?.());
  },
});

describe('PlIcon', () => {
  afterEach(() => {
    unregisterIcon('test-bolt');
    unregisterIcon('test-comp');
    unregisterIcon('test-batch-a');
    unregisterIcon('test-batch-b');
  });

  describe('rendering modes', () => {
    it('renders inline SVG from default slot', () => {
      const wrapper = mount(PlIcon, {
        slots: {
          default: '<svg viewBox="0 0 16 16" data-slot-svg><path d="M2 8h12" /></svg>',
        },
      });
      expect(wrapper.element.tagName).toBe('SPAN');
      expect(wrapper.classes()).toContain('pl-icon');
      expect(wrapper.classes()).toContain('pl-icon--inherit');
      expect(wrapper.find('svg[data-slot-svg]').exists()).toBe(true);
    });

    it('renders built-in stroked icon by name', () => {
      const wrapper = mount(PlIcon, { props: { name: 'search' } });
      const svg = wrapper.find('svg.pl-icon__svg');
      expect(svg.exists()).toBe(true);
      expect(svg.attributes('viewBox')).toBe('0 0 24 24');
      expect(svg.attributes('stroke')).toBe('currentColor');
      expect(svg.attributes('stroke-width')).toBe('var(--pl-icon-stroke-width, 1.75)');
      expect(svg.attributes('aria-hidden')).toBe('true');
      expect(svg.findAll('circle, path').length).toBe(2);
    });

    it('renders built-in filled icon (alert / alert-marked) without stroke-width override', () => {
      const wrapper = mount(PlIcon, { props: { name: 'alert' } });
      const svg = wrapper.find('svg.pl-icon__svg');
      expect(svg.exists()).toBe(true);
      expect(svg.attributes('viewBox')).toBe('0 0 32 32');
      expect(svg.attributes('fill')).toBe('currentColor');
      expect(svg.attributes('stroke')).toBe('none');
      expect(svg.attributes('stroke-width')).toBeUndefined();
    });

    it('renders UnoCSS / Iconify CSS class when name starts with i-', () => {
      const wrapper = mount(PlIcon, { props: { name: 'i-pl-alert' } });
      const span = wrapper.find('span.pl-icon__class');
      expect(span.exists()).toBe(true);
      expect(span.classes()).toContain('i-pl-alert');
      expect(span.attributes('aria-hidden')).toBe('true');
    });

    it('renders SVG <use> symbol from symbol prop or #name', () => {
      const bare = mount(PlIcon, { props: { symbol: 'icon-home' } });
      expect(bare.find('svg.pl-icon__svg use').attributes('href')).toBe('#icon-home');

      const external = mount(PlIcon, { props: { symbol: '/sprite.svg#icon-star' } });
      expect(external.find('svg.pl-icon__svg use').attributes('href')).toBe(
        '/sprite.svg#icon-star',
      );

      const viaName = mount(PlIcon, { props: { name: '#icon-bell' } });
      expect(viaName.find('svg.pl-icon__svg use').attributes('href')).toBe('#icon-bell');
    });

    it('renders Vue component via icon prop', () => {
      const wrapper = mount(PlIcon, { props: { icon: CustomSvgComponent } });
      const svg = wrapper.find('svg[data-custom="true"]');
      expect(svg.exists()).toBe(true);
      expect(svg.classes()).toContain('pl-icon__component');
      expect(svg.attributes('aria-hidden')).toBe('true');
    });

    it('renders src via CSS mask by default and background image in original mode', () => {
      const src = 'data:image/svg+xml,%3Csvg/%3E';
      const masked = mount(PlIcon, { props: { src } });
      const maskEl = masked.find('.pl-icon__mask');
      expect(maskEl.exists()).toBe(true);
      expect(maskEl.attributes('style')).toContain('--pl-icon-src');

      const original = mount(PlIcon, { props: { src, colorMode: 'original' } });
      const imageEl = original.find('.pl-icon__image');
      expect(imageEl.exists()).toBe(true);
      expect(imageEl.attributes('style')).toContain('--pl-icon-src');
    });

    it('renders fallback slot when name is unregistered', () => {
      const wrapper = mount(PlIcon, {
        props: { name: 'non-existent-icon' },
        slots: { fallback: '<span class="custom-fallback">?</span>' },
      });
      expect(wrapper.find('.custom-fallback').exists()).toBe(true);
    });

    it('falls through to name when default slot contains only comments', () => {
      const wrapper = mount(PlIcon, {
        props: { name: 'check' },
        slots: { default: '<!-- empty -->' },
      });
      expect(wrapper.find('svg.pl-icon__svg').exists()).toBe(true);
    });
  });

  describe('variants, sizes, color, and transforms', () => {
    it.each([
      'inherit',
      'default',
      'primary',
      'secondary',
      'muted',
      'destructive',
      'success',
      'warning',
      'info',
    ] as const)('applies variant class for %s', variant => {
      const wrapper = mount(PlIcon, { props: { name: 'info', variant } });
      expect(wrapper.classes()).toContain(`pl-icon--${variant}`);
    });

    it('applies preset size classes and custom number/string sizes', () => {
      const xs = mount(PlIcon, { props: { name: 'search', size: 'xs' } });
      expect(xs.classes()).toContain('pl-icon--xs');

      const small = mount(PlIcon, { props: { name: 'search', size: 'small' } });
      expect(small.classes()).toContain('pl-icon--small');

      const def = mount(PlIcon, { props: { name: 'search', size: 'default' } });
      expect(def.classes()).not.toContain('pl-icon--default');

      const large = mount(PlIcon, { props: { name: 'search', size: 'large' } });
      expect(large.classes()).toContain('pl-icon--large');

      const xl = mount(PlIcon, { props: { name: 'search', size: 'xl' } });
      expect(xl.classes()).toContain('pl-icon--xl');

      const num = mount(PlIcon, { props: { name: 'search', size: 28 } });
      expect(num.attributes('style')).toContain('--pl-icon-size: 28px');

      const cssLen = mount(PlIcon, { props: { name: 'search', size: '2rem' } });
      expect(cssLen.attributes('style')).toContain('--pl-icon-size: 2rem');
    });

    it('applies custom color, strokeWidth, spin, rotate, and flip', () => {
      const wrapper = mount(PlIcon, {
        props: {
          name: 'refresh',
          color: 'rgb(var(--pl-primary))',
          strokeWidth: 2.5,
          spin: true,
          rotate: 90,
          flip: 'horizontal',
        },
      });
      expect(wrapper.classes()).toContain('pl-icon--spin');
      expect(wrapper.classes()).toContain('pl-icon--flip-horizontal');
      const style = wrapper.attributes('style') ?? '';
      expect(style).toContain('--pl-icon-color: rgb(var(--pl-primary))');
      expect(style).toContain('--pl-icon-stroke-width: 2.5');
      expect(style).toContain('--pl-icon-rotate: 90deg');
    });
  });

  describe('states and interaction', () => {
    it('emits click when enabled and not loading', async () => {
      const onClick = vi.fn();
      const wrapper = mount(PlIcon, {
        props: { name: 'search', as: 'button', label: '搜索', onClick },
      });
      await wrapper.trigger('click');
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('renders loading spinner, sets aria-busy/aria-disabled, and blocks click', async () => {
      const onClick = vi.fn();
      const wrapper = mount(PlIcon, {
        props: { name: 'refresh', as: 'button', label: '刷新', loading: true, onClick },
      });
      expect(wrapper.classes()).toContain('pl-icon--loading');
      expect(wrapper.attributes('aria-busy')).toBe('true');
      expect(wrapper.attributes('aria-disabled')).toBe('true');
      expect(wrapper.attributes('disabled')).toBeUndefined();
      expect(wrapper.find('svg.pl-icon__spinner').exists()).toBe(true);
      await wrapper.trigger('click');
      expect(onClick).not.toHaveBeenCalled();
    });

    it('supports custom #loading slot', () => {
      const wrapper = mount(PlIcon, {
        props: { name: 'refresh', loading: true },
        slots: { loading: '<span class="custom-loader">...</span>' },
      });
      expect(wrapper.find('.custom-loader').exists()).toBe(true);
      expect(wrapper.find('svg.pl-icon__spinner').exists()).toBe(false);
    });

    it('sets disabled state and blocks click', async () => {
      const onClick = vi.fn();
      const wrapper = mount(PlIcon, {
        props: { name: 'trash', as: 'button', label: '删除', disabled: true, onClick },
      });
      expect(wrapper.classes()).toContain('pl-icon--disabled');
      expect(wrapper.attributes('disabled')).toBe('');
      await wrapper.trigger('click');
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe('polymorphism (as, href, asChild)', () => {
    it('renders native button when as="button"', () => {
      const wrapper = mount(PlIcon, {
        props: { name: 'plus', as: 'button', type: 'submit', label: '添加' },
      });
      expect(wrapper.element.tagName).toBe('BUTTON');
      expect(wrapper.attributes('type')).toBe('submit');
      expect(wrapper.classes()).toContain('pl-icon--interactive');
    });

    it('auto-renders anchor when href is provided and adds rel on _blank', () => {
      const wrapper = mount(PlIcon, {
        props: {
          name: 'external-link',
          href: 'https://example.com',
          target: '_blank',
          label: '打开外链',
        },
      });
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('href')).toBe('https://example.com');
      expect(wrapper.attributes('target')).toBe('_blank');
      expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
      expect(wrapper.attributes('type')).toBeUndefined();
    });

    it('respects explicit rel and removes href when anchor is disabled', async () => {
      const customRel = mount(PlIcon, {
        props: {
          name: 'external-link',
          href: 'https://example.com',
          target: '_blank',
          rel: 'nofollow',
          label: '外链',
        },
      });
      expect(customRel.attributes('rel')).toBe('nofollow');

      const onClick = vi.fn();
      const disabledLink = mount(PlIcon, {
        props: {
          name: 'external-link',
          href: 'https://example.com',
          disabled: true,
          label: '禁用链接',
          onClick,
        },
      });
      expect(disabledLink.element.tagName).toBe('A');
      expect(disabledLink.attributes('href')).toBeUndefined();
      expect(disabledLink.attributes('role')).toBe('link');
      expect(disabledLink.attributes('aria-disabled')).toBe('true');
      await disabledLink.trigger('click');
      expect(onClick).not.toHaveBeenCalled();
    });

    it('renders custom component via as prop', () => {
      const wrapper = mount(PlIcon, {
        props: {
          name: 'home',
          as: CustomLinkComponent,
          to: '/home',
          label: '首页',
        },
      });
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('data-to')).toBe('/home');
      expect(wrapper.classes()).toContain('pl-icon');
    });

    it('merges classes, style, and a11y onto single SVG child with asChild', () => {
      const wrapper = mount(PlIcon, {
        props: { asChild: true, variant: 'primary', size: 'large', label: '搜索' },
        slots: {
          default: '<svg viewBox="0 0 24 24" class="my-svg"><circle cx="11" cy="11" r="8" /></svg>',
        },
      });
      expect(wrapper.element.tagName.toLowerCase()).toBe('svg');
      expect(wrapper.classes()).toContain('pl-icon');
      expect(wrapper.classes()).toContain('pl-icon--primary');
      expect(wrapper.classes()).toContain('pl-icon--large');
      expect(wrapper.classes()).toContain('my-svg');
      expect(wrapper.attributes('role')).toBe('img');
      expect(wrapper.attributes('aria-label')).toBe('搜索');
    });

    it('swaps SVG to spinner and blocks clicks in asChild + loading mode', async () => {
      const childClick = vi.fn();
      const parentClick = vi.fn();

      const wrapper = mount(
        defineComponent({
          components: { PlIcon },
          setup() {
            return () => {
              const btn = h('button', { type: 'button', class: 'raw-btn', onClick: childClick }, [
                h('svg', { viewBox: '0 0 16 16' }),
              ]);
              return h(
                PlIcon,
                { asChild: true, loading: true, label: '保存中', onClick: parentClick },
                { default: () => btn },
              );
            };
          },
        }),
      );

      expect(wrapper.element.tagName).toBe('BUTTON');
      expect(wrapper.classes()).toContain('pl-icon');
      expect(wrapper.classes()).toContain('raw-btn');
      expect(wrapper.attributes('aria-busy')).toBe('true');
      expect(wrapper.attributes('aria-disabled')).toBe('true');
      expect(wrapper.find('svg.pl-icon__spinner').exists()).toBe(true);

      await wrapper.trigger('click');
      expect(childClick).not.toHaveBeenCalled();
      expect(parentClick).not.toHaveBeenCalled();
    });

    it('replaces SVG child with spinner SVG in asChild + loading mode', () => {
      const wrapper = mount(PlIcon, {
        props: { asChild: true, loading: true, variant: 'primary' },
        slots: {
          default: '<svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>',
        },
      });
      expect(wrapper.element.tagName.toLowerCase()).toBe('svg');
      expect(wrapper.classes()).toContain('pl-icon');
      expect(wrapper.classes()).toContain('pl-icon__spinner');
      expect(wrapper.attributes('aria-busy')).toBe('true');
      expect(wrapper.find('.pl-icon__spinner-arc').exists()).toBe(true);
    });
  });

  describe('accessibility and expose', () => {
    it('marks decorative icons aria-hidden="true" without role', () => {
      const wrapper = mount(PlIcon, { props: { name: 'star' } });
      expect(wrapper.attributes('aria-hidden')).toBe('true');
      expect(wrapper.attributes('role')).toBeUndefined();
    });

    it('exposes informative icons with role="img" and aria-label', () => {
      const wrapper = mount(PlIcon, { props: { name: 'warning', label: '警告提示' } });
      expect(wrapper.attributes('role')).toBe('img');
      expect(wrapper.attributes('aria-label')).toBe('警告提示');
      expect(wrapper.attributes('aria-hidden')).toBeUndefined();
    });

    it('respects fallthrough aria-label / aria-labelledby without adding aria-hidden', () => {
      const wrapper = mount(PlIcon, {
        props: { name: 'info' },
        attrs: { 'aria-label': '详情说明' },
      });
      expect(wrapper.attributes('role')).toBe('img');
      expect(wrapper.attributes('aria-label')).toBe('详情说明');
      expect(wrapper.attributes('aria-hidden')).toBeUndefined();
    });

    it('does not add aria-hidden or role="img" on interactive button/link icons', () => {
      const btn = mount(PlIcon, { props: { name: 'close', as: 'button', label: '关闭' } });
      expect(btn.attributes('aria-hidden')).toBeUndefined();
      expect(btn.attributes('role')).toBeUndefined();
      expect(btn.attributes('aria-label')).toBe('关闭');
    });

    it('exposes focus() and blur() methods', () => {
      const wrapper = mount(PlIcon, {
        props: { name: 'settings', as: 'button', label: '设置' },
        attachTo: document.body,
      });
      wrapper.vm.focus();
      expect(document.activeElement).toBe(wrapper.element);
      wrapper.vm.blur();
      expect(document.activeElement).not.toBe(wrapper.element);
      wrapper.unmount();
    });
  });

  describe('PlIconGroup', () => {
    it('renders horizontal/vertical layout and gap presets or custom values', () => {
      const wrapper = mount(PlIconGroup, {
        props: { orientation: 'vertical', gap: 'large' },
        slots: { default: '<span />' },
      });
      expect(wrapper.attributes('role')).toBe('group');
      expect(wrapper.classes()).toContain('pl-icon-group--vertical');
      expect(wrapper.classes()).toContain('pl-icon-group--gap-large');

      const customGap = mount(PlIconGroup, {
        props: { gap: 18 },
        slots: { default: '<span />' },
      });
      expect(customGap.attributes('style')).toContain('--pl-icon-group-gap: 18px');
    });

    it('propagates variant, size, color, strokeWidth, disabled and allows child overrides', () => {
      const wrapper = mount({
        components: { PlIconGroup, PlIcon },
        template: `
          <PlIconGroup variant="primary" size="large" color="rgb(var(--pl-info))" :stroke-width="2" disabled>
            <PlIcon name="home" class="inherited" />
            <PlIcon name="star" variant="warning" size="xs" :disabled="false" class="overridden" />
            <PlIcon name="bell" size="default" class="reset-size" />
          </PlIconGroup>
        `,
      });

      const inherited = wrapper.find('.inherited');
      expect(inherited.classes()).toContain('pl-icon--primary');
      expect(inherited.classes()).toContain('pl-icon--large');
      expect(inherited.classes()).toContain('pl-icon--disabled');
      expect(inherited.attributes('style')).toContain('--pl-icon-color: rgb(var(--pl-info))');
      expect(inherited.attributes('style')).toContain('--pl-icon-stroke-width: 2');

      const overridden = wrapper.find('.overridden');
      expect(overridden.classes()).toContain('pl-icon--warning');
      expect(overridden.classes()).toContain('pl-icon--xs');
      expect(overridden.classes()).not.toContain('pl-icon--disabled');

      const resetSize = wrapper.find('.reset-size');
      expect(resetSize.classes()).not.toContain('pl-icon--large');
    });
  });

  describe('icon registry API', () => {
    it('registers custom SVG definition and component reactively', async () => {
      expect(hasIcon('test-bolt')).toBe(false);

      const wrapper = mount(PlIcon, {
        props: { name: 'test-bolt' },
        slots: { fallback: '<span class="missing">missing</span>' },
      });
      expect(wrapper.find('.missing').exists()).toBe(true);

      registerIcon('test-bolt', {
        elements: [{ tag: 'polygon', attrs: { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' } }],
      });
      await nextTick();

      expect(hasIcon('test-bolt')).toBe(true);
      expect(getIcon('test-bolt')).toBeDefined();
      expect(getRegisteredIconNames()).toContain('test-bolt');
      expect(wrapper.find('svg.pl-icon__svg polygon').exists()).toBe(true);

      registerIcons({
        'test-comp': CustomSvgComponent,
        'test-batch-a': { elements: [{ tag: 'circle', attrs: { cx: 12, cy: 12, r: 5 } }] },
        'test-batch-b': { elements: [{ tag: 'rect', attrs: { x: 4, y: 4, width: 16, height: 16 } }] },
      });

      const compWrapper = mount(PlIcon, { props: { name: 'test-comp' } });
      expect(compWrapper.find('svg[data-custom="true"]').exists()).toBe(true);

      expect(unregisterIcon('test-bolt')).toBe(true);
      expect(hasIcon('test-bolt')).toBe(false);
    });
  });
});
