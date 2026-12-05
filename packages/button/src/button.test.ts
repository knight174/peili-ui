import { defineComponent, h, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import PlButton from './button.vue';
import PlButtonGroup from './button-group.vue';
import type { ButtonSize, ButtonVariant } from './props';

const RouterLinkStub = defineComponent({
  name: 'RouterLinkStub',
  props: {
    to: { type: String, required: true },
  },
  setup(props, { slots }) {
    return () => h('a', { href: props.to, class: 'router-link-stub' }, slots.default?.());
  },
});

describe('PlButton', () => {
  it('renders native button with defaults', () => {
    const wrapper = mount(PlButton, {
      slots: { default: '提交' },
    });

    const btn = wrapper.find('button');
    expect(btn.exists()).toBe(true);
    expect(btn.attributes('type')).toBe('button');
    expect(btn.classes()).toContain('pl-button');
    expect(btn.classes()).toContain('pl-button--default');
    expect(btn.attributes('disabled')).toBeUndefined();
    expect(btn.attributes('aria-disabled')).toBeUndefined();
    expect(btn.attributes('aria-busy')).toBeUndefined();
    expect(btn.text()).toBe('提交');
  });

  it.each<ButtonVariant>([
    'default',
    'secondary',
    'destructive',
    'outline',
    'ghost',
    'link',
  ])('applies variant class for %s', (variant) => {
    const wrapper = mount(PlButton, {
      props: { variant },
      slots: { default: variant },
    });

    expect(wrapper.classes()).toContain(`pl-button--${variant}`);
  });

  it.each<Exclude<ButtonSize, 'default'>>(['xs', 'small', 'large'])(
    'applies size class for %s',
    (size) => {
      const wrapper = mount(PlButton, {
        props: { size },
        slots: { default: size },
      });

      expect(wrapper.classes()).toContain(`pl-button--${size}`);
    },
  );

  it('does not add extra size class for default size', () => {
    const wrapper = mount(PlButton, {
      props: { variant: 'secondary', size: 'default' },
      slots: { default: 'Secondary' },
    });

    expect(wrapper.classes()).toContain('pl-button--secondary');
    expect(wrapper.classes()).not.toContain('pl-button--default');
  });

  it('supports native type, block, and icon props', () => {
    const wrapper = mount(PlButton, {
      props: { type: 'submit', block: true, icon: true },
      attrs: { 'aria-label': '搜索' },
    });

    expect(wrapper.attributes('type')).toBe('submit');
    expect(wrapper.classes()).toContain('pl-button--block');
    expect(wrapper.classes()).toContain('pl-button--icon');
    expect(wrapper.attributes('aria-label')).toBe('搜索');
  });

  it('emits click event when interactive', async () => {
    const wrapper = mount(PlButton, {
      slots: { default: '点我' },
    });

    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    expect(wrapper.emitted('click')![0][0]).toBeInstanceOf(MouseEvent);
  });

  it('blocks click and sets native disabled when disabled', async () => {
    const wrapper = mount(PlButton, {
      props: { disabled: true },
      slots: { default: '禁用' },
    });

    expect(wrapper.classes()).toContain('pl-button--disabled');
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.attributes('aria-disabled')).toBeUndefined();

    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('sets aria-busy and aria-disabled, keeps focusability, and blocks click when loading', async () => {
    const onParentClick = vi.fn();
    const wrapper = mount({
      components: { PlButton },
      template: '<div @click="onParentClick"><PlButton loading type="submit">保存</PlButton></div>',
      setup() {
        return { onParentClick };
      },
    });

    const btn = wrapper.findComponent(PlButton);
    expect(btn.classes()).toContain('pl-button--loading');
    expect(btn.attributes('disabled')).toBeUndefined();
    expect(btn.attributes('aria-disabled')).toBe('true');
    expect(btn.attributes('aria-busy')).toBe('true');
    expect(btn.find('.pl-button__loading').attributes('aria-hidden')).toBe('true');
    expect(btn.find('.pl-button__spinner').exists()).toBe(true);
    expect(btn.text()).toContain('保存');

    await btn.trigger('click');
    expect(btn.emitted('click')).toBeUndefined();
    expect(onParentClick).not.toHaveBeenCalled();
  });

  it('omits aria-disabled when both disabled and loading are true', () => {
    const wrapper = mount(PlButton, {
      props: { disabled: true, loading: true },
      slots: { default: '加载中' },
    });

    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.attributes('aria-disabled')).toBeUndefined();
    expect(wrapper.attributes('aria-busy')).toBe('true');
  });

  it('renders prefix, suffix, and custom loading slots properly', async () => {
    const wrapper = mount(PlButton, {
      props: { loading: false },
      slots: {
        prefix: '<span class="custom-prefix">P</span>',
        default: '内容',
        suffix: '<span class="custom-suffix">S</span>',
        loading: '<span class="custom-loader">L</span>',
      },
    });

    expect(wrapper.find('.custom-prefix').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
    expect(wrapper.find('.custom-loader').exists()).toBe(false);

    await wrapper.setProps({ loading: true });
    expect(wrapper.find('.custom-prefix').exists()).toBe(false);
    expect(wrapper.find('.custom-loader').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
    expect(wrapper.text()).toContain('内容');
  });

  it('hides default and suffix slots when icon button is loading', () => {
    const wrapper = mount(PlButton, {
      props: { icon: true, loading: true },
      slots: {
        default: '<span class="icon-glyph">*</span>',
        suffix: '<span class="icon-suffix">!</span>',
      },
    });

    expect(wrapper.find('.pl-button__spinner').exists()).toBe(true);
    expect(wrapper.find('.icon-glyph').exists()).toBe(false);
    expect(wrapper.find('.icon-suffix').exists()).toBe(false);
  });

  it('exposes focus and blur methods', () => {
    const wrapper = mount(PlButton, {
      attachTo: document.body,
      slots: { default: '聚焦测试' },
    });

    wrapper.vm.focus();
    expect(document.activeElement).toBe(wrapper.element);

    wrapper.vm.blur();
    expect(document.activeElement).not.toBe(wrapper.element);

    wrapper.unmount();
  });

  it('auto-renders as <a> when href is provided and omits button-only attributes', () => {
    const wrapper = mount(PlButton, {
      props: { href: 'https://example.com', target: '_blank' },
      slots: { default: '查看文档' },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('https://example.com');
    expect(wrapper.attributes('target')).toBe('_blank');
    expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
    expect(wrapper.attributes('type')).toBeUndefined();
    expect(wrapper.attributes('disabled')).toBeUndefined();
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('respects explicit rel when target="_blank"', () => {
    const wrapper = mount(PlButton, {
      props: { href: 'https://example.com', target: '_blank', rel: 'external' },
      slots: { default: '外链' },
    });

    expect(wrapper.attributes('rel')).toBe('external');
  });

  it('disables <a> cleanly with role="link", aria-disabled, no href, and blocked click', async () => {
    const wrapper = mount(PlButton, {
      props: { href: 'https://example.com', disabled: true },
      slots: { default: '禁用链接' },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBeUndefined();
    expect(wrapper.attributes('disabled')).toBeUndefined();
    expect(wrapper.attributes('role')).toBe('link');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.classes()).toContain('pl-button--disabled');

    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('keeps <a> focusable during loading while preventing click', async () => {
    const wrapper = mount(PlButton, {
      props: { href: 'https://example.com', loading: true },
      slots: { default: '加载中' },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('https://example.com');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('aria-busy')).toBe('true');

    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('supports rendering a custom component via `as` and exposes focus/blur', async () => {
    const wrapper = mount(PlButton, {
      attachTo: document.body,
      props: { as: RouterLinkStub, variant: 'outline' },
      attrs: { to: '/guide' },
      slots: { default: '指南' },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.classes()).toContain('router-link-stub');
    expect(wrapper.classes()).toContain('pl-button--outline');
    expect(wrapper.attributes('href')).toBe('/guide');
    expect(wrapper.attributes('type')).toBeUndefined();

    wrapper.vm.focus();
    expect(document.activeElement).toBe(wrapper.element);
    wrapper.vm.blur();
    expect(document.activeElement).not.toBe(wrapper.element);

    await wrapper.setProps({ disabled: true });
    expect(wrapper.attributes('tabindex')).toBe('-1');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();

    wrapper.unmount();
  });
});

describe('PlButtonGroup', () => {
  it('renders role="group" with horizontal orientation by default', () => {
    const wrapper = mount({
      components: { PlButton, PlButtonGroup },
      template: `
        <PlButtonGroup aria-label="视图切换">
          <PlButton>列表</PlButton>
          <PlButton>网格</PlButton>
        </PlButtonGroup>
      `,
    });

    const group = wrapper.find('.pl-button-group');
    expect(group.attributes('role')).toBe('group');
    expect(group.attributes('aria-label')).toBe('视图切换');
    expect(group.classes()).toContain('pl-button-group--horizontal');
    expect(group.classes()).not.toContain('pl-button-group--block');
    expect(wrapper.findAll('button')).toHaveLength(2);
  });

  it('supports vertical orientation and block modifier', () => {
    const wrapper = mount(PlButtonGroup, {
      props: { orientation: 'vertical', block: true },
      slots: {
        default: () => [h(PlButton, null, () => '上'), h(PlButton, null, () => '下')],
      },
    });

    expect(wrapper.classes()).toContain('pl-button-group--vertical');
    expect(wrapper.classes()).toContain('pl-button-group--block');
  });

  it('propagates variant, size, and disabled to child buttons while allowing child overrides', async () => {
    const wrapper = mount({
      components: { PlButton, PlButtonGroup },
      template: `
        <PlButtonGroup variant="outline" size="small" disabled>
          <PlButton class="btn-inherited">继承</PlButton>
          <PlButton class="btn-override" variant="default" size="large" :disabled="false">覆盖</PlButton>
        </PlButtonGroup>
      `,
    });

    const inherited = wrapper.find('.btn-inherited');
    expect(inherited.classes()).toContain('pl-button--outline');
    expect(inherited.classes()).toContain('pl-button--small');
    expect(inherited.classes()).toContain('pl-button--disabled');
    expect(inherited.attributes('disabled')).toBeDefined();

    const override = wrapper.find('.btn-override');
    expect(override.classes()).toContain('pl-button--default');
    expect(override.classes()).toContain('pl-button--large');
    expect(override.classes()).not.toContain('pl-button--disabled');
    expect(override.attributes('disabled')).toBeUndefined();
  });

  it('reactively updates child buttons when group props change', async () => {
    const size = ref<ButtonSize>('small');
    const disabled = ref(false);

    const wrapper = mount({
      components: { PlButton, PlButtonGroup },
      setup() {
        return { size, disabled };
      },
      template: `
        <PlButtonGroup :size="size" :disabled="disabled">
          <PlButton>操作</PlButton>
        </PlButtonGroup>
      `,
    });

    const btn = wrapper.find('button');
    expect(btn.classes()).toContain('pl-button--small');
    expect(btn.attributes('disabled')).toBeUndefined();

    size.value = 'large';
    disabled.value = true;
    await wrapper.vm.$nextTick();

    expect(btn.classes()).toContain('pl-button--large');
    expect(btn.classes()).not.toContain('pl-button--small');
    expect(btn.attributes('disabled')).toBeDefined();
  });
});

describe('PlButton asChild', () => {
  it('merges button classes, attrs, and click handlers onto a child <a> without extra wrapper', async () => {
    const onBtnClick = vi.fn();
    const onLinkClick = vi.fn();

    const wrapper = mount({
      components: { PlButton },
      setup() {
        return { onBtnClick, onLinkClick };
      },
      template: `
        <PlButton
          as-child
          variant="outline"
          size="small"
          class="outer-cls"
          data-track="hero"
          @click="onBtnClick"
        >
          <!-- leading comment -->
          <a class="inner-cls" href="/docs" @click.prevent="onLinkClick">查看文档</a>
        </PlButton>
      `,
    });

    expect(wrapper.find('button').exists()).toBe(false);
    const anchor = wrapper.find('a');
    expect(anchor.exists()).toBe(true);
    expect(anchor.classes()).toEqual(
      expect.arrayContaining([
        'pl-button',
        'pl-button--outline',
        'pl-button--small',
        'outer-cls',
        'inner-cls',
      ]),
    );
    expect(anchor.attributes('href')).toBe('/docs');
    expect(anchor.attributes('data-track')).toBe('hero');
    expect(anchor.attributes('type')).toBeUndefined();

    await anchor.trigger('click');
    expect(onLinkClick).toHaveBeenCalledTimes(1);
    expect(onBtnClick).toHaveBeenCalledTimes(1);
  });

  it('blocks both child and button clicks and sets disabled a11y attrs on <a>', async () => {
    const onBtnClick = vi.fn();
    const onLinkClick = vi.fn();

    const wrapper = mount({
      components: { PlButton },
      setup() {
        return { onBtnClick, onLinkClick };
      },
      template: `
        <PlButton as-child disabled @click="onBtnClick">
          <a href="/docs" @click="onLinkClick">禁用链接</a>
        </PlButton>
      `,
    });

    const anchor = wrapper.find('a');
    expect(anchor.attributes('href')).toBeUndefined();
    expect(anchor.attributes('disabled')).toBeUndefined();
    expect(anchor.attributes('role')).toBe('link');
    expect(anchor.attributes('aria-disabled')).toBe('true');
    expect(anchor.classes()).toContain('pl-button--disabled');

    await anchor.trigger('click');
    expect(onLinkClick).not.toHaveBeenCalled();
    expect(onBtnClick).not.toHaveBeenCalled();
  });

  it('injects loading spinner into child <a>, keeps href, and blocks clicks while loading', async () => {
    const onBtnClick = vi.fn();
    const onLinkClick = vi.fn();

    const wrapper = mount({
      components: { PlButton },
      setup() {
        return { onBtnClick, onLinkClick };
      },
      template: `
        <PlButton as-child loading @click="onBtnClick">
          <a href="/docs" @click="onLinkClick">跳转中</a>
        </PlButton>
      `,
    });

    const anchor = wrapper.find('a');
    expect(anchor.attributes('href')).toBe('/docs');
    expect(anchor.attributes('aria-busy')).toBe('true');
    expect(anchor.attributes('aria-disabled')).toBe('true');
    expect(anchor.find('.pl-button__spinner').exists()).toBe(true);
    expect(anchor.text()).toContain('跳转中');

    await anchor.trigger('click');
    expect(onLinkClick).not.toHaveBeenCalled();
    expect(onBtnClick).not.toHaveBeenCalled();
  });

  it('replaces child icon with spinner when asChild, icon, and loading are combined', () => {
    const wrapper = mount({
      components: { PlButton },
      template: `
        <PlButton as-child icon loading aria-label="同步中">
          <a href="/sync"><span class="child-icon">*</span></a>
        </PlButton>
      `,
    });

    const anchor = wrapper.find('a');
    expect(anchor.classes()).toEqual(
      expect.arrayContaining(['pl-button--icon', 'pl-button--loading']),
    );
    expect(anchor.find('.pl-button__spinner').exists()).toBe(true);
    expect(anchor.find('.child-icon').exists()).toBe(false);
  });

  it('supports custom component child, merges refs for focus/blur, and injects prefix slot', async () => {
    const childRef = ref<unknown>(null);
    const btnRef = ref<{ focus: () => void; blur: () => void } | null>(null);

    const wrapper = mount({
      components: { PlButton, RouterLinkStub },
      setup() {
        return { childRef, btnRef };
      },
      template: `
        <PlButton ref="btnRef" as-child variant="secondary">
          <template #prefix>
            <span class="slot-prefix">*</span>
          </template>
          <RouterLinkStub ref="childRef" to="/guide">指南</RouterLinkStub>
        </PlButton>
      `,
    }, {
      attachTo: document.body,
    });

    const anchor = wrapper.find('a');
    expect(anchor.classes()).toEqual(
      expect.arrayContaining(['router-link-stub', 'pl-button', 'pl-button--secondary']),
    );
    expect(anchor.attributes('href')).toBe('/guide');
    expect(anchor.find('.slot-prefix').exists()).toBe(true);
    expect(anchor.text()).toContain('指南');
    expect(childRef.value).not.toBeNull();

    btnRef.value?.focus();
    expect(document.activeElement).toBe(anchor.element);
    btnRef.value?.blur();
    expect(document.activeElement).not.toBe(anchor.element);

    wrapper.unmount();
  });

  it('inherits PlButtonGroup context when used with asChild', () => {
    const wrapper = mount({
      components: { PlButton, PlButtonGroup },
      template: `
        <PlButtonGroup variant="outline" size="small">
          <PlButton as-child>
            <a href="/a">A</a>
          </PlButton>
          <PlButton as-child>
            <a href="/b">B</a>
          </PlButton>
        </PlButtonGroup>
      `,
    });

    const links = wrapper.findAll('a');
    expect(links).toHaveLength(2);
    links.forEach((link) => {
      expect(link.classes()).toContain('pl-button--outline');
      expect(link.classes()).toContain('pl-button--small');
    });
  });
});
