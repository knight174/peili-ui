/* eslint-disable vue/one-component-per-file */
import { describe, expect, it } from 'vitest';
import { defineComponent, nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import PlAvatar from './avatar.vue';
import PlAvatarGroup from './avatar-group.vue';
import type { AvatarShape, AvatarSizePreset, AvatarStatus, AvatarVariant } from './props';

describe('PlAvatar', () => {
  it('renders image with alt, dimensions, load/error fallback chain, and reload', async () => {
    const wrapper = mount(PlAvatar, {
      props: {
        src: 'https://example.com/avatar.png',
        name: 'Peili UI',
        size: 56,
      },
    });

    const img = wrapper.find('img.pl-avatar__image');
    expect(img.exists()).toBe(true);
    expect(img.attributes('alt')).toBe('Peili UI');
    expect(img.attributes('width')).toBe('56');
    expect(img.attributes('height')).toBe('56');
    expect(wrapper.attributes('style')).toContain('--pl-avatar-size: 56px');

    await img.trigger('error');
    await nextTick();
    expect(wrapper.emitted('error')).toHaveLength(1);
    expect(wrapper.vm.imageStatus()).toBe('error');
    expect(wrapper.find('img.pl-avatar__image').exists()).toBe(false);
    expect(wrapper.find('.pl-avatar__initials').text()).toBe('PU');
    expect(wrapper.attributes('role')).toBe('img');
    expect(wrapper.attributes('aria-label')).toBe('Peili UI');

    wrapper.vm.reload();
    await nextTick();
    expect(wrapper.vm.imageStatus()).toBe('loading');
    expect(wrapper.find('img.pl-avatar__image').exists()).toBe(true);

    await wrapper.find('img.pl-avatar__image').trigger('load');
    expect(wrapper.vm.imageStatus()).toBe('loaded');
    expect(wrapper.emitted('load')).toHaveLength(1);
  });

  it('extracts Chinese and Latin initials and falls back to icon or fallback slot', () => {
    const zh = mount(PlAvatar, { props: { name: '欧阳修' } });
    expect(zh.find('.pl-avatar__initials').text()).toBe('阳修');

    const en = mount(PlAvatar, { props: { name: 'Ada Lovelace' } });
    expect(en.find('.pl-avatar__initials').text()).toBe('AL');

    const defaultIcon = mount(PlAvatar);
    expect(defaultIcon.find('.pl-avatar__icon').exists()).toBe(true);

    const customFallback = mount(PlAvatar, {
      slots: { fallback: '<em>FB</em>' },
    });
    expect(customFallback.find('.pl-avatar__fallback em').text()).toBe('FB');
  });

  it('supports variants, shapes, preset sizes, status indicators, and polymorphism', async () => {
    const variants: AvatarVariant[] = [
      'default',
      'secondary',
      'inverted',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    const shapes: AvatarShape[] = ['circle', 'rounded', 'square'];
    const sizes: AvatarSizePreset[] = ['xs', 'small', 'default', 'large'];
    const statuses: AvatarStatus[] = ['online', 'offline', 'busy', 'away'];

    variants.forEach(variant => {
      const w = mount(PlAvatar, { props: { variant, name: 'A' } });
      expect(w.classes()).toContain(`pl-avatar--${variant}`);
    });

    shapes.forEach(shape => {
      const w = mount(PlAvatar, { props: { shape, name: 'A' } });
      expect(w.classes()).toContain(`pl-avatar--${shape}`);
    });

    sizes.forEach(size => {
      const w = mount(PlAvatar, { props: { size, name: 'A' } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-avatar--${size}`);
      }
    });

    statuses.forEach(status => {
      const w = mount(PlAvatar, {
        props: { status, statusLabel: '在线', statusPlacement: 'top-end', name: 'A' },
      });
      const dot = w.find('.pl-avatar__status');
      expect(dot.classes()).toContain(`pl-avatar__status--${status}`);
      expect(dot.classes()).toContain('pl-avatar__status--top-end');
      expect(dot.attributes('role')).toBe('img');
      expect(dot.attributes('aria-label')).toBe('在线');
    });

    const link = mount(PlAvatar, {
      props: { href: 'https://example.com', target: '_blank', name: 'Alice' },
    });
    expect(link.element.tagName).toBe('A');
    expect(link.attributes('href')).toBe('https://example.com');
    expect(link.attributes('rel')).toBe('noopener noreferrer');

    const disabledLink = mount(PlAvatar, {
      props: { href: 'https://example.com', disabled: true, name: 'Alice' },
    });
    expect(disabledLink.attributes('href')).toBeUndefined();
    expect(disabledLink.attributes('aria-disabled')).toBe('true');
    await disabledLink.trigger('click');
    expect(disabledLink.emitted('click')).toBeUndefined();

    const asChild = mount(PlAvatar, {
      props: { asChild: true, variant: 'primary' },
      slots: { default: '<button type="button">A</button>' },
    });
    expect(asChild.element.tagName).toBe('BUTTON');
    expect(asChild.classes()).toContain('pl-avatar');
    expect(asChild.classes()).toContain('pl-avatar--primary');
  });

  it('inherits props and collapses excess avatars in PlAvatarGroup', () => {
    const Host = defineComponent({
      components: { PlAvatar, PlAvatarGroup },
      template: `
        <PlAvatarGroup :max="2" size="small" shape="rounded" variant="primary" aria-label="项目成员">
          <PlAvatar name="张伟" />
          <PlAvatar name="李敏" variant="success" />
          <PlAvatar name="王磊" />
          <PlAvatar name="赵雪" />
        </PlAvatarGroup>
      `,
    });

    const wrapper = mount(Host);
    expect(wrapper.find('.pl-avatar-group').attributes('role')).toBe('group');
    expect(wrapper.find('.pl-avatar-group').attributes('aria-label')).toBe('项目成员');

    const avatars = wrapper.findAll('.pl-avatar');
    expect(avatars).toHaveLength(3);
    expect(avatars[0].classes()).toContain('pl-avatar--small');
    expect(avatars[0].classes()).toContain('pl-avatar--rounded');
    expect(avatars[0].classes()).toContain('pl-avatar--primary');
    expect(avatars[1].classes()).toContain('pl-avatar--success');
    expect(avatars[2].classes()).toContain('pl-avatar-group__overflow');
    expect(avatars[2].text()).toBe('+2');
  });
});
