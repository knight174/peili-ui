import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import PlAlert from './alert.vue';
import PlAlertGroup from './alert-group.vue';

describe('PlAlert', () => {
  it('renders title, description, default icon, and auto-resolved ARIA roles', () => {
    const wInfo = mount(PlAlert, {
      props: {
        variant: 'info',
        title: '系统说明',
        description: '当前页面支持快捷键操作。',
      },
    });
    const elInfo = wInfo.find('.pl-alert');
    expect(elInfo.exists()).toBe(true);
    expect(elInfo.attributes('role')).toBe('status');
    expect(elInfo.attributes('aria-labelledby')).toBeTruthy();
    expect(elInfo.attributes('aria-describedby')).toBeTruthy();
    expect(elInfo.classes()).toContain('pl-alert--info');
    expect(elInfo.classes()).toContain('pl-alert--soft');
    expect(elInfo.classes()).toContain('pl-alert--block');
    expect(wInfo.find('.pl-alert__title').text()).toBe('系统说明');
    expect(wInfo.find('.pl-alert__description').text()).toBe('当前页面支持快捷键操作。');
    expect(wInfo.find('.pl-alert__icon').exists()).toBe(true);

    const wDestructive = mount(PlAlert, {
      props: { variant: 'destructive', title: '提交失败' },
    });
    expect(wDestructive.find('.pl-alert').attributes('role')).toBe('alert');

    const wDefault = mount(PlAlert, {
      props: { variant: 'default', title: '一般提示' },
    });
    expect(wDefault.find('.pl-alert').attributes('role')).toBe('note');

    const wNone = mount(PlAlert, {
      props: { role: 'none', title: '无角色提示' },
    });
    expect(wNone.find('.pl-alert').attributes('role')).toBeUndefined();
    expect(wNone.find('.pl-alert').attributes('aria-labelledby')).toBeUndefined();
  });

  it('supports all variants, appearances, sizes, and layout modifiers', () => {
    const variants = [
      'default',
      'secondary',
      'inverted',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ] as const;
    const appearances = ['soft', 'outline', 'solid', 'accent'] as const;
    const sizes = ['xs', 'small', 'default', 'large'] as const;

    variants.forEach((variant) => {
      const w = mount(PlAlert, { props: { variant, title: variant } });
      expect(w.find('.pl-alert').classes()).toContain(`pl-alert--${variant}`);
      w.unmount();
    });

    appearances.forEach((appearance) => {
      const w = mount(PlAlert, { props: { appearance, title: appearance } });
      expect(w.find('.pl-alert').classes()).toContain(`pl-alert--${appearance}`);
      w.unmount();
    });

    sizes.forEach((size) => {
      const w = mount(PlAlert, {
        props: {
          size,
          title: size,
          block: false,
          banner: true,
          bordered: false,
          center: true,
          showIcon: false,
        },
      });
      const el = w.find('.pl-alert');
      expect(el.classes()).toContain(`pl-alert--${size}`);
      expect(el.classes()).not.toContain('pl-alert--block');
      expect(el.classes()).toContain('pl-alert--banner');
      expect(el.classes()).toContain('pl-alert--borderless');
      expect(el.classes()).toContain('pl-alert--center');
      expect(w.find('.pl-alert__icon').exists()).toBe(false);
      w.unmount();
    });
  });

  it('renders custom slots (#title, #default, #prefix, #suffix, #close, #loading)', () => {
    const wrapper = mount(PlAlert, {
      props: { closable: true },
      slots: {
        title: () => '自定义标题',
        default: () => '自定义描述正文',
        prefix: () => h('span', { class: 'custom-prefix' }, 'P'),
        suffix: () => h('button', { class: 'custom-suffix', type: 'button' }, '重试'),
        close: () => h('span', { class: 'custom-close' }, 'X'),
      },
    });

    expect(wrapper.find('.pl-alert__title').text()).toBe('自定义标题');
    expect(wrapper.find('.pl-alert__description').text()).toBe('自定义描述正文');
    expect(wrapper.find('.custom-prefix').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
    expect(wrapper.find('.custom-close').exists()).toBe(true);

    const loadingWrapper = mount(PlAlert, {
      props: { loading: true, title: '同步中' },
      slots: {
        loading: () => h('span', { class: 'custom-loader' }, 'L'),
      },
    });
    expect(loadingWrapper.find('.custom-loader').exists()).toBe(true);
  });

  it('supports closable uncontrolled/controlled state, Escape key, and async beforeClose guard', async () => {
    const wUncontrolled = mount(PlAlert, {
      props: { closable: true, title: '可关闭提示' },
    });
    expect(wUncontrolled.find('.pl-alert__close').attributes('aria-label')).toBe('关闭提示');

    await wUncontrolled.find('.pl-alert__close').trigger('click');
    await nextTick();
    await nextTick();
    expect(wUncontrolled.emitted('close')?.[0]).toEqual(['close-button']);
    expect(wUncontrolled.emitted('update:modelValue')?.[0]).toEqual([false]);
    expect(wUncontrolled.find('.pl-alert').exists()).toBe(false);

    // Escape 键关闭
    const wEsc = mount(PlAlert, {
      props: { closable: true, title: '按 Esc 关闭' },
    });
    await wEsc.find('.pl-alert').trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(wEsc.emitted('close')?.[0]).toEqual(['escape']);

    // 异步 beforeClose 拦截与自动 loading
    let resolveGuard!: (allowed: boolean) => void;
    const beforeClose = vi.fn(() => new Promise<boolean>((resolve) => {
      resolveGuard = resolve;
    }));
    const wAsync = mount(PlAlert, {
      props: { closable: true, title: '异步校验关闭', beforeClose },
    });

    await wAsync.find('.pl-alert__close').trigger('click');
    await nextTick();
    expect(beforeClose).toHaveBeenCalledWith('close-button');
    expect(wAsync.find('.pl-alert').attributes('aria-busy')).toBe('true');

    // 返回 false 取消关闭
    resolveGuard(false);
    await nextTick();
    await nextTick();
    expect(wAsync.find('.pl-alert').attributes('aria-busy')).toBeUndefined();
    expect(wAsync.emitted('close')).toBeUndefined();
    expect(wAsync.find('.pl-alert').exists()).toBe(true);
  });

  it('guards interactions and sets ARIA attributes when loading or disabled', async () => {
    const onAction = vi.fn();
    const onClick = vi.fn();

    const wLoading = mount(PlAlert, {
      props: {
        variant: 'destructive',
        loading: true,
        closable: true,
        title: '加载中',
        action: { label: '重试', onClick: onAction },
        onClick,
      },
    });
    const elLoading = wLoading.find('.pl-alert');
    expect(elLoading.attributes('aria-busy')).toBe('true');
    // 加载态自动降级为 status，避免打断式播报
    expect(elLoading.attributes('role')).toBe('status');
    expect(wLoading.find('.pl-alert__spinner').exists()).toBe(true);
    expect(wLoading.find('.pl-alert__close').attributes('disabled')).toBeDefined();
    expect(wLoading.find('.pl-alert__action').attributes('disabled')).toBeDefined();

    await wLoading.find('.pl-alert__close').trigger('click');
    await wLoading.find('.pl-alert__action').trigger('click');
    await elLoading.trigger('click');
    await elLoading.trigger('keydown', { key: 'Escape' });
    expect(onAction).not.toHaveBeenCalled();
    expect(onClick).not.toHaveBeenCalled();
    expect(wLoading.emitted('close')).toBeUndefined();

    const wDisabled = mount(PlAlert, {
      props: {
        disabled: true,
        closable: true,
        href: 'https://example.com',
        title: '禁用链接提示',
      },
    });
    const elDisabled = wDisabled.find('a.pl-alert');
    expect(elDisabled.attributes('aria-disabled')).toBe('true');
    expect(elDisabled.attributes('href')).toBeUndefined();
    expect(elDisabled.attributes('tabindex')).toBe('-1');
  });

  it('supports polymorphism via as, href with target="_blank" rel auto-fill, and asChild', async () => {
    const wAs = mount(PlAlert, {
      props: { as: 'aside', title: '侧边说明' },
    });
    expect(wAs.find('aside.pl-alert').exists()).toBe(true);

    const wLink = mount(PlAlert, {
      props: {
        href: 'https://example.com/docs',
        target: '_blank',
        title: '查看迁移指南',
      },
    });
    const anchor = wLink.find('a.pl-alert');
    expect(anchor.exists()).toBe(true);
    expect(anchor.attributes('href')).toBe('https://example.com/docs');
    expect(anchor.attributes('target')).toBe('_blank');
    expect(anchor.attributes('rel')).toBe('noopener noreferrer');

    const wAsChild = mount(PlAlert, {
      props: {
        asChild: true,
        variant: 'warning',
        appearance: 'accent',
        href: 'https://example.com/warn',
        target: '_blank',
      },
      slots: {
        default: () => h('a', { class: 'custom-link' }, '自定义子元素提示'),
      },
    });
    const childAnchor = wAsChild.find('a.custom-link');
    expect(childAnchor.exists()).toBe(true);
    expect(childAnchor.classes()).toContain('pl-alert');
    expect(childAnchor.classes()).toContain('pl-alert--warning');
    expect(childAnchor.classes()).toContain('pl-alert--accent');
    expect(childAnchor.attributes('href')).toBe('https://example.com/warn');
    expect(childAnchor.attributes('rel')).toBe('noopener noreferrer');
  });

  it('invokes built-in action button/link and supports closeOnClick and exposed open/close', async () => {
    const onAction = vi.fn();
    const wrapper = mount(PlAlert, {
      props: {
        title: '有可用更新',
        action: {
          label: '立即更新',
          variant: 'primary',
          closeOnClick: true,
          onClick: onAction,
        },
      },
    });

    await wrapper.find('.pl-alert__action').trigger('click');
    await nextTick();
    await nextTick();
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(wrapper.emitted('action')).toHaveLength(1);
    expect(wrapper.emitted('close')?.[0]).toEqual(['action']);
    expect(wrapper.find('.pl-alert').exists()).toBe(false);

    const exposed = wrapper.vm as unknown as { open: () => void; visible: boolean };
    expect(exposed.visible).toBe(false);
    exposed.open();
    await nextTick();
    expect(exposed.visible).toBe(true);
    expect(wrapper.find('.pl-alert').exists()).toBe(true);
  });

  it('inherits group props from PlAlertGroup and allows child overrides', () => {
    const wrapper = mount({
      components: { PlAlertGroup, PlAlert },
      template: `
        <PlAlertGroup
          variant="warning"
          appearance="accent"
          size="small"
          :closable="true"
          :gap="16"
        >
          <PlAlert title="继承组配置" />
          <PlAlert title="子项覆盖" variant="success" appearance="solid" size="large" :closable="false" />
        </PlAlertGroup>
      `,
    });

    const group = wrapper.find('.pl-alert-group');
    expect(group.attributes('style')).toContain('--pl-alert-group-gap: 16px');

    const alerts = wrapper.findAll('.pl-alert');
    expect(alerts).toHaveLength(2);
    expect(alerts[0].classes()).toContain('pl-alert--warning');
    expect(alerts[0].classes()).toContain('pl-alert--accent');
    expect(alerts[0].classes()).toContain('pl-alert--small');
    expect(alerts[0].find('.pl-alert__close').exists()).toBe(true);

    expect(alerts[1].classes()).toContain('pl-alert--success');
    expect(alerts[1].classes()).toContain('pl-alert--solid');
    expect(alerts[1].classes()).toContain('pl-alert--large');
    expect(alerts[1].find('.pl-alert__close').exists()).toBe(false);
  });
});
