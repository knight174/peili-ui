import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import { resetOverlayStack } from '@peili-ui/shared';
import PlDropdown from './dropdown.vue';
import PlDropdownGroup from './dropdown-group.vue';
import type {
  DropdownOption,
  DropdownOptionItem,
  DropdownSize,
  DropdownVariant,
} from './props';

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

const BASIC_OPTIONS: DropdownOption[] = [
  { label: '编辑', value: 'edit', icon: 'edit', shortcut: '⌘E' },
  { label: '复制', value: 'copy', icon: 'copy' },
  { label: '归档', value: 'archive', disabled: true },
  { label: '删除', value: 'delete', divided: true, variant: 'destructive', icon: 'trash' },
];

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

describe('PlDropdown', () => {
  it('renders defaults with WAI-ARIA menu semantics, native button items, and <hr> dividers', () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: BASIC_OPTIONS,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '更多操作'),
      },
    });

    const triggerBtn = wrapper.find('button[aria-haspopup="menu"]');
    const menu = wrapper.find('.pl-dropdown__menu');
    const popup = wrapper.find('.pl-popup');

    expect(triggerBtn.exists()).toBe(true);
    expect(triggerBtn.attributes('id')).toMatch(/^pl-dropdown-\d+-trigger$/);
    expect(triggerBtn.attributes('aria-expanded')).toBe('false');
    expect(triggerBtn.attributes('aria-controls')).toBe(menu.attributes('id'));

    expect(menu.attributes('focusgroup')).toBe('menu nomemory');
    expect(menu.attributes('role')).toBe('menu');
    expect(menu.attributes('aria-labelledby')).toBe(triggerBtn.attributes('id'));
    expect(menu.classes()).toContain('pl-dropdown__menu--has-leading');

    const items = menu.findAll('.pl-dropdown__item');
    expect(items).toHaveLength(4);
    expect(items[0].element.tagName).toBe('BUTTON');
    expect(items[0].attributes('type')).toBe('button');
    expect(items[0].attributes('role')).toBe('menuitem');
    expect(items[2].attributes('aria-disabled')).toBe('true');
    expect(items[2].attributes('tabindex')).toBe('-1');
    expect(items[3].classes()).toContain('pl-dropdown__item--destructive');

    const divider = menu.find('hr.pl-dropdown__divider');
    expect(divider.exists()).toBe(true);

    const shortcut = items[0].find('.pl-dropdown__item-trailing');
    expect(shortcut.attributes('aria-hidden')).toBe('true');
    expect(shortcut.text()).toBe('⌘E');

    expect(popup.classes()).toContain('pl-dropdown');
    expect(popup.classes()).toContain('pl-dropdown--default');
  });

  it('supports explicit ariaLabel and preserves author-provided trigger ARIA attributes', () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: BASIC_OPTIONS,
        ariaLabel: '操作菜单',
        teleported: false,
      },
      slots: {
        default: () => h('button', {
          id: 'custom-trigger',
          type: 'button',
          'aria-controls': 'custom-menu',
        }, '操作'),
      },
    });

    const triggerBtn = wrapper.find('#custom-trigger');
    const menu = wrapper.find('.pl-dropdown__menu');

    expect(triggerBtn.attributes('aria-controls')).toBe('custom-menu');
    expect(menu.attributes('aria-label')).toBe('操作菜单');
    expect(menu.attributes('aria-labelledby')).toBeUndefined();
  });

  it('wraps plain text triggers in keyboard-operable focusable span', async () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: BASIC_OPTIONS,
        teleported: false,
      },
      slots: {
        default: () => '文字触发器',
      },
    });

    const trigger = wrapper.find('.pl-dropdown__trigger');
    expect(trigger.exists()).toBe(true);
    expect(trigger.attributes('role')).toBe('button');
    expect(trigger.attributes('tabindex')).toBe('0');
    expect(trigger.attributes('aria-haspopup')).toBe('menu');

    await trigger.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('true');
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);

    await trigger.trigger('keydown', { key: ' ' });
    await trigger.trigger('keyup', { key: ' ' });
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('false');
  });

  it('renders all menu variants, sizes, and dimension tokens', () => {
    const variants: DropdownVariant[] = ['default', 'secondary', 'inverted', 'outline'];
    variants.forEach((variant) => {
      const wrapper = mountAttached(PlDropdown, {
        props: {
          options: BASIC_OPTIONS,
          variant,
          teleported: false,
        },
        slots: { default: () => h('button', { type: 'button' }, variant) },
      });
      expect(wrapper.find('.pl-popup').classes()).toContain(`pl-dropdown--${variant}`);
    });

    const sizes: DropdownSize[] = ['xs', 'small', 'default', 'large'];
    sizes.forEach((size) => {
      const wrapper = mountAttached(PlDropdown, {
        props: {
          options: BASIC_OPTIONS,
          size,
          width: 240,
          minWidth: 180,
          maxHeight: 260,
          showArrow: true,
          teleported: false,
        },
        slots: { default: () => h('button', { type: 'button' }, size) },
      });
      const popup = wrapper.find('.pl-popup');
      if (size === 'default') {
        expect(popup.classes()).not.toContain('pl-dropdown--default-size');
      } else {
        expect(popup.classes()).toContain(`pl-dropdown--${size}`);
      }
      const style = popup.attributes('style') ?? '';
      expect(style).toContain('--pl-dropdown-menu-width: 240px');
      expect(style).toContain('--pl-dropdown-menu-min-width: 180px');
      expect(style).toContain('--pl-dropdown-menu-max-height: 260px');
      expect(wrapper.find('.pl-popup__arrow').exists()).toBe(true);
    });
  });

  it('renders option groups, checkable items, descriptions, and polymorphic link items', async () => {
    const groupedOptions: DropdownOptionItem[] = [
      {
        label: '视图设置',
        options: [
          { label: '显示侧栏', value: 'sidebar', type: 'checkbox', checked: true },
          { label: '紧凑密度', value: 'compact', type: 'radio', checked: false, description: '缩小行间距' },
        ],
      },
      {
        label: '外部链接',
        divided: true,
        options: [
          {
            label: '官方文档',
            value: 'docs',
            href: 'https://example.com/docs',
            target: '_blank',
          },
          {
            label: '禁用链接',
            value: 'disabled-link',
            href: 'https://example.com/locked',
            disabled: true,
          },
        ],
      },
      {
        label: '已禁用分组',
        disabled: true,
        options: [
          { label: '导出', value: 'export' },
        ],
      },
    ];

    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: groupedOptions,
        visible: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '菜单'),
      },
    });

    const groups = wrapper.findAll('.pl-dropdown__group');
    expect(groups).toHaveLength(3);
    expect(groups[0].attributes('role')).toBe('group');
    expect(groups[0].attributes('aria-labelledby')).toBe(
      groups[0].find('.pl-dropdown__group-label').attributes('id'),
    );

    const checkboxItem = wrapper.find('[role="menuitemcheckbox"]');
    expect(checkboxItem.exists()).toBe(true);
    expect(checkboxItem.attributes('aria-checked')).toBe('true');

    const radioItem = wrapper.find('[role="menuitemradio"]');
    expect(radioItem.exists()).toBe(true);
    expect(radioItem.attributes('aria-checked')).toBe('false');
    expect(radioItem.find('.pl-dropdown__item-description').text()).toBe('缩小行间距');

    const links = wrapper.findAll('a.pl-dropdown__item');
    expect(links).toHaveLength(2);
    expect(links[0].attributes('href')).toBe('https://example.com/docs');
    expect(links[0].attributes('target')).toBe('_blank');
    expect(links[0].attributes('rel')).toBe('noopener noreferrer');
    expect(links[0].attributes('type')).toBeUndefined();

    // Disabled link omits href and blocks command
    expect(links[1].attributes('href')).toBeUndefined();
    expect(links[1].attributes('aria-disabled')).toBe('true');
    await links[1].trigger('click');
    expect(wrapper.emitted('command')).toBeUndefined();

    // Group disabled disables child items
    const disabledGroupItem = groups[2].find('.pl-dropdown__item');
    expect(disabledGroupItem.attributes('aria-disabled')).toBe('true');
    await disabledGroupItem.trigger('click');
    expect(wrapper.emitted('command')).toBeUndefined();
  });

  it('emits command with (value, option), respects hideOnClick / keepOpen, and blocks disabled / loading', async () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: [
          { label: '编辑', value: 'edit' },
          { label: '保持展开', value: 'stay', keepOpen: true },
          { label: '禁用', value: 'locked', disabled: true },
        ],
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '打开'),
      },
    });

    const trigger = wrapper.find('button[aria-haspopup="menu"]');
    await trigger.trigger('click');
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('true');

    const items = wrapper.findAll('.pl-dropdown__item');

    // Disabled item does nothing
    await items[2].trigger('click');
    expect(wrapper.emitted('command')).toBeUndefined();
    expect(trigger.attributes('aria-expanded')).toBe('true');

    // keepOpen item emits command without closing
    await items[1].trigger('click');
    expect(wrapper.emitted('command')?.[0]).toEqual([
      'stay',
      expect.objectContaining({ label: '保持展开', value: 'stay', keepOpen: true }),
    ]);
    expect(trigger.attributes('aria-expanded')).toBe('true');

    // Normal item emits command and closes
    await items[0].trigger('click');
    await nextTick();
    expect(wrapper.emitted('command')?.[1]).toEqual([
      'edit',
      expect.objectContaining({ label: '编辑', value: 'edit' }),
    ]);
    expect(trigger.attributes('aria-expanded')).toBe('false');
  });

  it('renders loading state with aria-busy and custom empty/header/footer/item/prefix/suffix slots', () => {
    const loadingWrapper = mountAttached(PlDropdown, {
      props: {
        options: BASIC_OPTIONS,
        loading: true,
        visible: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '加载中'),
        header: () => h('div', { class: 'custom-header' }, '账号信息'),
        footer: () => h('div', { class: 'custom-footer' }, '底部操作'),
      },
    });

    expect(loadingWrapper.find('.pl-dropdown__menu').attributes('aria-busy')).toBe('true');
    expect(loadingWrapper.find('.pl-dropdown__loading').exists()).toBe(true);
    expect(loadingWrapper.find('.custom-header').exists()).toBe(true);
    expect(loadingWrapper.find('.custom-footer').exists()).toBe(false);

    const emptyWrapper = mountAttached(PlDropdown, {
      props: {
        options: [],
        emptyText: '没有可用命令',
        visible: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '空菜单'),
      },
    });
    expect(emptyWrapper.find('.pl-dropdown__empty').text()).toBe('没有可用命令');

    const customSlotWrapper = mountAttached(PlDropdown, {
      props: {
        options: [{ label: '设置', value: 'settings' }],
        visible: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '插槽'),
        prefix: ({ option }: { option: DropdownOption }) => h('span', { class: 'slot-pre' }, `P:${option.value}`),
        item: ({ option }: { option: DropdownOption }) => h('span', { class: 'slot-item' }, `I:${option.label}`),
        suffix: () => h('span', { class: 'slot-suf' }, 'NEW'),
        footer: ({ close }: { close: () => void }) => h('button', { class: 'slot-close', onClick: close }, '关闭'),
      },
    });

    expect(customSlotWrapper.find('.slot-pre').text()).toBe('P:settings');
    expect(customSlotWrapper.find('.slot-item').text()).toBe('I:设置');
    expect(customSlotWrapper.find('.slot-suf').text()).toBe('NEW');
    expect(customSlotWrapper.find('.slot-close').exists()).toBe(true);
  });

  it('supports keyboard navigation (ArrowDown/Up, Home/End, Typeahead, Space on checkbox, Escape, Tab)', async () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: [
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta (disabled)', value: 'beta', disabled: true },
          { label: 'Gamma', value: 'gamma', type: 'checkbox', checked: false },
          { label: 'Delta', value: 'delta' },
        ],
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'my-trigger' }, '操作'),
      },
    });

    const trigger = wrapper.find('.my-trigger');
    (trigger.element as HTMLElement).focus();

    // Pointer click opens without moving focus into menu items
    await trigger.trigger('mousedown');
    await trigger.trigger('click');
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(trigger.element);

    // ArrowDown on open trigger enters first enabled item
    await trigger.trigger('keydown', { key: 'ArrowDown' });
    const items = wrapper.findAll('.pl-dropdown__item');
    expect(document.activeElement).toBe(items[0].element);

    // ArrowDown skips disabled item (index 1) and lands on index 2 (Gamma)
    const menu = wrapper.find('.pl-dropdown__menu');
    await menu.trigger('keydown', { key: 'ArrowDown' });
    expect(document.activeElement).toBe(items[2].element);

    // Space on menuitemcheckbox emits command and stays open (WAI-ARIA APG)
    await items[2].trigger('keydown', { key: ' ' });
    await nextTick();
    expect(wrapper.emitted('command')?.[0]?.[0]).toBe('gamma');
    expect(trigger.attributes('aria-expanded')).toBe('true');

    // End jumps to last enabled item (Delta)
    await menu.trigger('keydown', { key: 'End' });
    expect(document.activeElement).toBe(items[3].element);

    // ArrowDown wraps to first enabled item (Alpha)
    await menu.trigger('keydown', { key: 'ArrowDown' });
    expect(document.activeElement).toBe(items[0].element);

    // Typeahead 'd' jumps to Delta
    await menu.trigger('keydown', { key: 'd' });
    expect(document.activeElement).toBe(items[3].element);

    // Home jumps back to Alpha
    await menu.trigger('keydown', { key: 'Home' });
    expect(document.activeElement).toBe(items[0].element);

    // Escape closes menu and restores focus to trigger
    await menu.trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger.element);

    // ArrowUp on closed trigger opens and focuses last enabled item (Delta)
    vi.advanceTimersByTime(300);
    await trigger.trigger('keydown', { key: 'ArrowUp' });
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(items[3].element);

    // Tab closes menu without restoring focus to trigger
    await menu.trigger('keydown', { key: 'Tab' });
    await nextTick();
    expect(trigger.attributes('aria-expanded')).toBe('false');
    expect(document.activeElement).not.toBe(trigger.element);

    // Enter on menuitemcheckbox emits command and closes menu
    (trigger.element as HTMLElement).focus();
    await trigger.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    await menu.trigger('keydown', { key: 'ArrowDown' });
    expect(document.activeElement).toBe(items[2].element);
    await items[2].trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(wrapper.emitted('command')?.[1]?.[0]).toBe('gamma');
    expect(trigger.attributes('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger.element);
  });

  it('omits leading alignment slot when no icons, checkables, or prefix exist and merges custom link rel', async () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: [
          { label: '纯文本指令', value: 'plain' },
          {
            label: '外链',
            value: 'ext',
            href: 'https://example.com',
            target: '_blank',
            rel: 'nofollow',
          },
        ],
        visible: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '打开'),
      },
    });

    expect(wrapper.find('.pl-dropdown__menu').classes()).not.toContain('pl-dropdown__menu--has-leading');
    expect(wrapper.find('.pl-dropdown__item-leading').exists()).toBe(false);

    const link = wrapper.find('a.pl-dropdown__item');
    expect(link.attributes('rel')).toBe('nofollow noopener noreferrer');

    // Hover-follows-focus for mouse pointermove, skipped for touch
    const items = wrapper.findAll('.pl-dropdown__item');
    await items[0].trigger('pointermove', { pointerType: 'touch' });
    expect(document.activeElement).not.toBe(items[0].element);

    await items[0].trigger('pointermove', { pointerType: 'mouse' });
    expect(document.activeElement).toBe(items[0].element);
  });

  it('supports controlled v-model:visible and exposed open/close/toggle/updatePosition methods', async () => {
    const visible = ref(false);
    const dropdownRef = ref<any>(null);

    const Host = defineComponent({
      setup() {
        return () => h(
          PlDropdown,
          {
            ref: dropdownRef,
            visible: visible.value,
            'onUpdate:visible': (val: boolean) => { visible.value = val; },
            trigger: 'manual',
            options: BASIC_OPTIONS,
            teleported: false,
          },
          {
            default: () => h('button', { type: 'button' }, '受控'),
          },
        );
      },
    });

    const wrapper = mountAttached(Host);
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('false');

    dropdownRef.value.open();
    await nextTick();
    expect(visible.value).toBe(true);
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('true');

    dropdownRef.value.toggle();
    await nextTick();
    expect(visible.value).toBe(false);

    dropdownRef.value.open();
    await nextTick();
    expect(visible.value).toBe(true);

    dropdownRef.value.close();
    await nextTick();
    expect(visible.value).toBe(false);
  });

  it('supports asChild without adding a reference wrapper element', async () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: BASIC_OPTIONS,
        asChild: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button', class: 'direct-trigger' }, '直接透传'),
      },
    });

    expect(wrapper.find('.pl-popup__reference').exists()).toBe(false);
    const btn = wrapper.find('.direct-trigger');
    expect(btn.exists()).toBe(true);
    expect(btn.attributes('aria-haspopup')).toBe('menu');
    expect(btn.attributes('aria-expanded')).toBe('false');

    await btn.trigger('click');
    await nextTick();
    expect(btn.attributes('aria-expanded')).toBe('true');
  });

  it('blocks opening when disabled', async () => {
    const wrapper = mountAttached(PlDropdown, {
      props: {
        options: BASIC_OPTIONS,
        disabled: true,
        teleported: false,
      },
      slots: {
        default: () => h('button', { type: 'button' }, '禁用'),
      },
    });

    const btn = wrapper.find('button');
    await btn.trigger('click');
    await nextTick();
    expect(wrapper.emitted('visible-change')).toBeUndefined();
    expect(btn.attributes('aria-haspopup')).toBeUndefined();
  });
});

describe('PlDropdownGroup', () => {
  it('propagates defaults with child overrides and enforces exclusive opening by default', async () => {
    const Host = defineComponent({
      setup() {
        return () => h(
          PlDropdownGroup,
          {
            variant: 'inverted',
            size: 'small',
            showArrow: true,
            hideOnClick: false,
          },
          {
            default: () => [
              h(
                PlDropdown,
                { options: BASIC_OPTIONS, teleported: false },
                { default: () => h('button', { type: 'button', class: 'btn-a' }, '菜单 A') },
              ),
              h(
                PlDropdown,
                {
                  options: BASIC_OPTIONS,
                  variant: 'outline',
                  size: 'large',
                  teleported: false,
                },
                { default: () => h('button', { type: 'button', class: 'btn-b' }, '菜单 B') },
              ),
            ],
          },
        );
      },
    });

    const wrapper = mountAttached(Host);
    const popups = wrapper.findAll('.pl-popup');

    // First child inherits group variant & size
    expect(popups[0].classes()).toContain('pl-dropdown--inverted');
    expect(popups[0].classes()).toContain('pl-dropdown--small');
    expect(popups[0].find('.pl-popup__arrow').exists()).toBe(true);

    // Second child overrides variant & size
    expect(popups[1].classes()).toContain('pl-dropdown--outline');
    expect(popups[1].classes()).toContain('pl-dropdown--large');

    const btnA = wrapper.find('.btn-a');
    const btnB = wrapper.find('.btn-b');

    // Open A
    await btnA.trigger('click');
    await nextTick();
    expect(btnA.attributes('aria-expanded')).toBe('true');
    expect(btnB.attributes('aria-expanded')).toBe('false');

    // Opening B automatically closes A because exclusive defaults to true
    await btnB.trigger('click');
    await nextTick();
    expect(btnA.attributes('aria-expanded')).toBe('false');
    expect(btnB.attributes('aria-expanded')).toBe('true');
  });

  it('allows multiple menus open simultaneously when exclusive is false', async () => {
    const Host = defineComponent({
      setup() {
        return () => h(
          PlDropdownGroup,
          {
            exclusive: false,
            closeOnClickOutside: false,
          },
          {
            default: () => [
              h(
                PlDropdown,
                { options: BASIC_OPTIONS, teleported: false },
                { default: () => h('button', { type: 'button', class: 'btn-1' }, '菜单 1') },
              ),
              h(
                PlDropdown,
                { options: BASIC_OPTIONS, teleported: false },
                { default: () => h('button', { type: 'button', class: 'btn-2' }, '菜单 2') },
              ),
            ],
          },
        );
      },
    });

    const wrapper = mountAttached(Host);
    const btn1 = wrapper.find('.btn-1');
    const btn2 = wrapper.find('.btn-2');

    await btn1.trigger('click');
    await btn2.trigger('click');
    await nextTick();

    expect(btn1.attributes('aria-expanded')).toBe('true');
    expect(btn2.attributes('aria-expanded')).toBe('true');
  });
});
