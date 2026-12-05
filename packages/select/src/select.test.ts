import { describe, expect, it, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import PlSelect from './select.vue';
import type {
  SelectOption,
  SelectOptionItem,
  SelectSize,
  SelectStatus,
  SelectVariant,
} from './props';

const baseOptions: SelectOption[] = [
  { label: '苹果', value: 'apple', description: '红富士苹果' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange', disabled: true },
  { label: '葡萄', value: 'grape' },
];

const groupedOptions: SelectOptionItem[] = [
  {
    label: '热带水果',
    options: [
      { label: '芒果', value: 'mango' },
      { label: '菠萝', value: 'pineapple' },
    ],
  },
  {
    label: '温带水果（缺货）',
    disabled: true,
    options: [
      { label: '樱桃', value: 'cherry' },
    ],
  },
];

afterEach(() => {
  document.body.innerHTML = '';
});

describe('PlSelect', () => {
  it('renders combobox button with defaults and accessible ARIA bindings', () => {
    const wrapper = mount(PlSelect, {
      props: {
        options: baseOptions,
        placeholder: '请选择水果',
        teleported: false,
      },
    });

    expect(wrapper.classes()).toContain('pl-select');
    expect(wrapper.classes()).toContain('pl-select--outline');
    expect(wrapper.classes()).toContain('pl-select--block');
    expect(wrapper.classes()).not.toContain('pl-select--default');

    const combobox = wrapper.find('button.pl-select__combobox');
    expect(combobox.exists()).toBe(true);
    expect(combobox.attributes('type')).toBe('button');
    expect(combobox.attributes('role')).toBe('combobox');
    expect(combobox.attributes('aria-haspopup')).toBe('listbox');
    expect(combobox.attributes('aria-expanded')).toBe('false');
    expect(combobox.attributes('aria-controls')).toMatch(/^pl-select-listbox-\d+$/);
    expect(combobox.attributes('aria-invalid')).toBeUndefined();
    expect(combobox.attributes('aria-busy')).toBeUndefined();
    expect(combobox.text()).toContain('请选择水果');

    const listbox = wrapper.find('[role="listbox"]');
    expect(listbox.attributes('id')).toBe(combobox.attributes('aria-controls'));
  });

  it.each<SelectVariant>(['outline', 'filled', 'ghost'])(
    'applies variant class for %s',
    (variant) => {
      const wrapper = mount(PlSelect, {
        props: { variant, teleported: false },
      });
      expect(wrapper.classes()).toContain(`pl-select--${variant}`);
    },
  );

  it.each<Exclude<SelectSize, 'default'>>(['xs', 'small', 'large'])(
    'applies size class on root and dropdown for %s',
    (size) => {
      const wrapper = mount(PlSelect, {
        props: { size, options: baseOptions, teleported: false },
      });
      expect(wrapper.classes()).toContain(`pl-select--${size}`);
      expect(wrapper.find('.pl-select__dropdown').classes()).toContain(`pl-select__dropdown--${size}`);
    },
  );

  it('does not add extra size class for default size', () => {
    const wrapper = mount(PlSelect, {
      props: { size: 'default', teleported: false },
    });
    expect(wrapper.classes()).not.toContain('pl-select--default');
  });

  it.each<Exclude<SelectStatus, 'default'>>(['error', 'warning', 'success'])(
    'applies status class and syncs aria-invalid for %s',
    (status) => {
      const wrapper = mount(PlSelect, {
        props: { status, teleported: false },
      });
      expect(wrapper.classes()).toContain(`pl-select--${status}`);
      const combobox = wrapper.find('[role="combobox"]');
      if (status === 'error') {
        expect(combobox.attributes('aria-invalid')).toBe('true');
      } else {
        expect(combobox.attributes('aria-invalid')).toBeUndefined();
      }
    },
  );

  it('supports inline layout when block is false', () => {
    const wrapper = mount(PlSelect, {
      props: { block: false, teleported: false },
    });
    expect(wrapper.classes()).not.toContain('pl-select--block');
  });

  it('forwards class/style to root and native/aria attrs to combobox', () => {
    const wrapper = mount(PlSelect, {
      props: { teleported: false },
      attrs: {
        id: 'fruit-select',
        'aria-describedby': 'fruit-help',
        'aria-required': 'true',
        class: 'custom-select',
        style: 'max-width: 240px',
      },
    });

    expect(wrapper.classes()).toContain('custom-select');
    expect(wrapper.attributes('style')).toContain('max-width: 240px');
    expect(wrapper.attributes('id')).toBeUndefined();

    const combobox = wrapper.find('[role="combobox"]');
    expect(combobox.attributes('id')).toBe('fruit-select');
    expect(combobox.attributes('aria-describedby')).toBe('fruit-help');
    expect(combobox.attributes('aria-required')).toBe('true');
  });

  it('opens dropdown, selects enabled option, and ignores disabled option', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: null,
        options: baseOptions,
        teleported: false,
      },
    });

    await wrapper.find('.pl-select__trigger').trigger('click');
    expect(wrapper.classes()).toContain('pl-select--open');
    expect(wrapper.find('[role="combobox"]').attributes('aria-expanded')).toBe('true');
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);

    const options = wrapper.findAll('[role="option"]');
    expect(options).toHaveLength(4);
    expect(options[2].attributes('aria-disabled')).toBe('true');

    // Clicking disabled option does nothing
    await options[2].trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.classes()).toContain('pl-select--open');

    // Clicking enabled option selects and closes
    await options[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['banana']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['banana']);
    expect(wrapper.emitted('visible-change')?.[1]).toEqual([false]);
    expect(wrapper.classes()).not.toContain('pl-select--open');
  });

  it('renders checkmark indicator for selected option', () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 'apple',
        options: baseOptions,
        teleported: false,
      },
    });

    const options = wrapper.findAll('[role="option"]');
    expect(options[0].attributes('aria-selected')).toBe('true');
    expect(options[0].find('.pl-select__check').exists()).toBe(true);
    expect(options[1].find('.pl-select__check').exists()).toBe(false);
  });

  it('supports keyboard navigation (ArrowDown, ArrowUp, Home, End, Enter, Space, Escape)', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: null,
        options: baseOptions,
        teleported: false,
      },
    });

    const combobox = wrapper.find('[role="combobox"]');

    // ArrowDown opens and activates first enabled option (index 0: apple)
    await combobox.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.classes()).toContain('pl-select--open');
    expect(combobox.attributes('aria-activedescendant')).toMatch(/-0$/);

    // ArrowDown moves to index 1 (banana)
    await combobox.trigger('keydown', { key: 'ArrowDown' });
    expect(combobox.attributes('aria-activedescendant')).toMatch(/-1$/);

    // ArrowDown skips disabled index 2 (orange) and lands on index 3 (grape)
    await combobox.trigger('keydown', { key: 'ArrowDown' });
    expect(combobox.attributes('aria-activedescendant')).toMatch(/-3$/);

    // Home jumps back to index 0 (apple)
    await combobox.trigger('keydown', { key: 'Home' });
    expect(combobox.attributes('aria-activedescendant')).toMatch(/-0$/);

    // End jumps to last enabled index 3 (grape)
    await combobox.trigger('keydown', { key: 'End' });
    expect(combobox.attributes('aria-activedescendant')).toMatch(/-3$/);

    // Enter selects grape and closes
    await combobox.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['grape']);
    expect(wrapper.classes()).not.toContain('pl-select--open');

    // Space opens on keyup (matching native button behavior)
    await combobox.trigger('keydown', { key: ' ' });
    expect(wrapper.classes()).not.toContain('pl-select--open');
    await combobox.trigger('keyup', { key: ' ' });
    expect(wrapper.classes()).toContain('pl-select--open');

    // Escape closes dropdown
    await combobox.trigger('keydown', { key: 'Escape' });
    expect(wrapper.classes()).not.toContain('pl-select--open');
  });

  it('blocks interaction when disabled', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 'apple',
        options: baseOptions,
        disabled: true,
        clearable: true,
        teleported: false,
      },
    });

    expect(wrapper.classes()).toContain('pl-select--disabled');
    expect(wrapper.find('.pl-select__clear').exists()).toBe(false);

    const combobox = wrapper.find('[role="combobox"]');
    expect(combobox.attributes('aria-disabled')).toBe('true');

    await wrapper.find('.pl-select__trigger').trigger('click');
    expect(wrapper.classes()).not.toContain('pl-select--open');

    await combobox.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.classes()).not.toContain('pl-select--open');
  });

  it('renders loading spinner, sets aria-busy, keeps focusable, and blocks opening and clearing', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 'apple',
        options: baseOptions,
        loading: true,
        clearable: true,
        teleported: false,
      },
    });

    expect(wrapper.classes()).toContain('pl-select--loading');
    expect(wrapper.find('.pl-select__spinner').exists()).toBe(true);
    expect(wrapper.find('.pl-select__clear').exists()).toBe(false);

    const combobox = wrapper.find('[role="combobox"]');
    expect(combobox.attributes('aria-busy')).toBe('true');
    expect(combobox.attributes('disabled')).toBeUndefined();

    await wrapper.find('.pl-select__trigger').trigger('click');
    expect(wrapper.classes()).not.toContain('pl-select--open');

    await combobox.trigger('keydown', { key: 'Enter' });
    expect(wrapper.classes()).not.toContain('pl-select--open');
  });

  it('supports keyboard-focusable clear button with aria-label and emits clear', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 'apple',
        options: baseOptions,
        clearable: true,
        clearLabel: '清除所选水果',
        teleported: false,
      },
      attachTo: document.body,
    });

    const clearBtn = wrapper.find('button.pl-select__clear');
    expect(clearBtn.exists()).toBe(true);
    expect(clearBtn.attributes('aria-label')).toBe('清除所选水果');
    expect(clearBtn.attributes('tabindex')).toBeUndefined();

    await clearBtn.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null]);
    expect(wrapper.emitted('change')?.[0]).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
    expect(document.activeElement).toBe(wrapper.find('[role="combobox"]').element);

    wrapper.unmount();
  });

  it('supports option groups with ARIA group semantics and inherited disabled state', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        options: groupedOptions,
        teleported: false,
      },
    });

    const groups = wrapper.findAll('[role="group"]');
    expect(groups).toHaveLength(2);
    expect(groups[0].attributes('aria-labelledby')).toBe(
      groups[0].find('.pl-select__group-label').attributes('id'),
    );

    const options = wrapper.findAll('[role="option"]');
    expect(options).toHaveLength(3);
    expect(options[2].attributes('aria-disabled')).toBe('true');

    await wrapper.find('.pl-select__trigger').trigger('click');
    await options[2].trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    await options[0].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['mango']);
  });

  it('supports multiple selection, tag removal, and maxTagCount collapsing', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: ['apple', 'banana', 'grape'],
        options: baseOptions,
        multiple: true,
        maxTagCount: 2,
        clearable: true,
        teleported: false,
      },
    });

    expect(wrapper.classes()).toContain('pl-select--multiple');
    expect(wrapper.find('[role="listbox"]').attributes('aria-multiselectable')).toBe('true');

    const tags = wrapper.findAll('.pl-select__tag');
    expect(tags).toHaveLength(3); // 2 visible tags + 1 collapsed count tag
    expect(tags[2].text()).toBe('+1');

    // Remove first tag
    await wrapper.find('.pl-select__tag-close').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['banana', 'grape']]);
    expect(wrapper.emitted('remove-tag')?.[0]).toEqual(['apple']);

    // Clear resets to empty array in multiple mode
    await wrapper.find('.pl-select__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([[]]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('supports filterable search with IME-safe Enter handling', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: null,
        options: baseOptions,
        filterable: true,
        noMatchText: '没有找到',
        teleported: false,
      },
    });

    const input = wrapper.find('input.pl-select__search');
    expect(input.exists()).toBe(true);
    expect(input.attributes('role')).toBe('combobox');
    expect(input.attributes('aria-autocomplete')).toBe('list');

    // IME composition should defer search and suppress Enter selection
    await input.trigger('compositionstart');
    (input.element as HTMLInputElement).value = 'ping';
    await input.trigger('input');
    expect(wrapper.emitted('search')).toBeUndefined();

    await input.trigger('keydown', { key: 'Enter', isComposing: true });
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    (input.element as HTMLInputElement).value = '苹果';
    await input.trigger('compositionend');
    expect(wrapper.emitted('search')?.[0]).toEqual(['苹果']);
    expect(wrapper.classes()).toContain('pl-select--open');
    expect(wrapper.findAll('[role="option"]')).toHaveLength(1);

    // keyCode 229 fallback also suppresses Enter
    await input.trigger('keydown', { key: 'Enter', keyCode: 229 });
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    // Normal Enter selects filtered option
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['apple']);

    // Unmatched query displays noMatchText
    await wrapper.find('.pl-select__trigger').trigger('click');
    await input.setValue('不存在的水果');
    await nextTick();
    expect(wrapper.findAll('[role="option"]')).toHaveLength(0);
    expect(wrapper.find('.pl-select__empty').text()).toContain('没有找到');
  });

  it('supports custom slots (prefix, suffix, loading, label, option, header, footer, empty)', () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 'apple',
        options: baseOptions,
        loading: true,
        teleported: false,
      },
      slots: {
        prefix: '<span class="custom-prefix">P</span>',
        suffix: '<span class="custom-suffix">S</span>',
        loading: '<span class="custom-loading">L</span>',
        label: ({ option }: { option: SelectOption }) => `已选:${option.label}`,
        header: '<div class="custom-header">Header</div>',
        footer: '<div class="custom-footer">Footer</div>',
      },
    });

    expect(wrapper.find('.custom-prefix').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
    expect(wrapper.find('.custom-loading').exists()).toBe(true);
    expect(wrapper.find('.pl-select__value').text()).toContain('已选:苹果');
    expect(wrapper.find('.custom-header').exists()).toBe(true);
    expect(wrapper.find('.custom-footer').exists()).toBe(true);

    const emptyWrapper = mount(PlSelect, {
      props: { options: [], teleported: false },
      slots: { empty: '<span class="custom-empty">空空如也</span>' },
    });
    expect(emptyWrapper.find('.custom-empty').text()).toBe('空空如也');
  });

  it('renders hidden form inputs when name prop is set', () => {
    const single = mount(PlSelect, {
      props: { name: 'fruit', modelValue: 'apple', options: baseOptions, teleported: false },
    });
    const hiddenSingle = single.find('input[type="hidden"][name="fruit"]');
    expect(hiddenSingle.exists()).toBe(true);
    expect((hiddenSingle.element as HTMLInputElement).value).toBe('apple');

    const multi = mount(PlSelect, {
      props: {
        name: 'fruits',
        multiple: true,
        modelValue: ['apple', 'grape'],
        options: baseOptions,
        teleported: false,
      },
    });
    const hiddenMulti = multi.findAll('input[type="hidden"][name="fruits"]');
    expect(hiddenMulti).toHaveLength(2);
    expect(hiddenMulti.map(item => (item.element as HTMLInputElement).value)).toEqual(['apple', 'grape']);
  });

  it('exposes open, close, clear, focus, and blur methods', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 'apple',
        options: baseOptions,
        teleported: false,
      },
      attachTo: document.body,
    });

    const vm = wrapper.vm as unknown as {
      open: () => void;
      close: () => void;
      clear: () => void;
      focus: () => void;
      blur: () => void;
    };

    vm.focus();
    expect(document.activeElement).toBe(wrapper.find('[role="combobox"]').element);

    vm.open();
    await nextTick();
    expect(wrapper.classes()).toContain('pl-select--open');

    vm.close();
    await nextTick();
    expect(wrapper.classes()).not.toContain('pl-select--open');

    vm.clear();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);

    vm.blur();
    expect(document.activeElement).not.toBe(wrapper.find('[role="combobox"]').element);

    wrapper.unmount();
  });

  it('preserves explicit aria-invalid and aria-busy attributes', () => {
    const wrapper = mount(PlSelect, {
      props: { status: 'default', loading: false, teleported: false },
      attrs: { 'aria-invalid': 'true', 'aria-busy': 'true' },
    });

    const combobox = wrapper.find('[role="combobox"]');
    expect(combobox.attributes('aria-invalid')).toBe('true');
    expect(combobox.attributes('aria-busy')).toBe('true');
  });

  it('handles falsy numeric value 0 properly including display and clearable', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: 0,
        options: [
          { label: '零', value: 0 },
          { label: '一', value: 1 },
        ],
        clearable: true,
        teleported: false,
      },
    });

    expect(wrapper.find('.pl-select__value').text()).toBe('零');
    expect(wrapper.find('.pl-select__clear').exists()).toBe(true);

    await wrapper.find('.pl-select__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null]);
  });

  it('supports typeahead navigation in non-filterable mode', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        options: [
          { label: 'Apple', value: 'apple' },
          { label: 'Banana', value: 'banana' },
          { label: 'Cherry', value: 'cherry' },
        ],
        teleported: false,
      },
    });

    const combobox = wrapper.find('[role="combobox"]');
    await combobox.trigger('keydown', { key: 'c' });
    expect(wrapper.classes()).toContain('pl-select--open');
    expect(combobox.attributes('aria-activedescendant')).toMatch(/-2$/);
  });

  it('supports Backspace removing last tag in multiple filterable mode and custom filterMethod', async () => {
    const wrapper = mount(PlSelect, {
      props: {
        modelValue: ['apple', 'banana'],
        options: baseOptions,
        multiple: true,
        filterable: true,
        filterMethod: (q, opt) => String(opt.value).startsWith(q.toLowerCase()),
        teleported: false,
      },
    });

    const input = wrapper.find('input.pl-select__search');
    await input.trigger('keydown', { key: 'Backspace' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['apple']]);
    expect(wrapper.emitted('remove-tag')?.[0]).toEqual(['banana']);

    await input.setValue('gr');
    expect(wrapper.findAll('[role="option"]')).toHaveLength(1);
    expect(wrapper.find('[role="option"]').text()).toContain('葡萄');

    // Tab closes dropdown and resets search query
    await input.trigger('keydown', { key: 'Tab' });
    expect(wrapper.classes()).not.toContain('pl-select--open');
    expect(wrapper.findAll('[role="option"]')).toHaveLength(4);
  });
});
