import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { FORM_ITEM_SHARED_CONTEXT_KEY } from '@peili-ui/shared';
import PlCalendar from './calendar.vue';
import type { CalendarSize } from './props';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 26));
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

function dayButton(wrapper: ReturnType<typeof mount>, iso: string) {
  return wrapper.find(`[data-iso="${iso}"]`);
}

function createFormItemContext(overrides: {
  onFieldBlur?: () => void;
  inputId?: string;
} = {}) {
  const tokenSeen = { claimed: false };
  return {
    inputId: { value: overrides.inputId ?? 'form-calendar' },
    labelId: { value: 'form-calendar-label' },
    describedbyId: { value: 'form-calendar-help' },
    status: { value: 'error' as const },
    validateState: { value: 'error' as const },
    size: { value: undefined },
    disabled: { value: undefined },
    readonly: { value: undefined },
    required: { value: true },
    hasValidation: { value: true },
    claimInputId: () => {
      tokenSeen.claimed = true;
    },
    releaseInputId: () => {},
    isPrimaryControl: () => true,
    markGroupControl: () => {},
    unmarkGroupControl: () => {},
    registerControl: () => {},
    unregisterControl: () => {},
    onFieldInput: () => {},
    onFieldChange: () => {},
    onFieldBlur: overrides.onFieldBlur ?? (() => {}),
  };
}

describe('PlCalendar', () => {
  it('renders an inline month grid with weekday headers and selected day', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-26',
        defaultPanelDate: '2026-12-01',
      },
    });

    expect(wrapper.classes()).toContain('pl-calendar');
    expect(wrapper.classes()).toContain('pl-calendar--inline');
    expect(wrapper.find('[role="grid"]').exists()).toBe(true);
    expect(wrapper.findAll('[role="columnheader"]')).toHaveLength(7);
    expect(wrapper.findAll('[role="gridcell"]')).toHaveLength(42);

    const selected = dayButton(wrapper, '2026-12-26');
    expect(selected.exists()).toBe(true);
    expect(selected.classes()).toContain('pl-calendar-panel__day--selected');
    expect(wrapper.find('[aria-current="date"]').exists()).toBe(true);
    expect(wrapper.find('[aria-live="polite"]').text()).toContain('2026');
  });

  it('selects a day and emits ISO value', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-01',
        defaultPanelDate: '2026-12-01',
      },
    });

    await dayButton(wrapper, '2026-12-15').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2026-12-15']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['2026-12-15']);
  });

  it('supports uncontrolled defaultValue and Date input', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        defaultValue: new Date(2026, 11, 8),
        defaultPanelDate: '2026-12-01',
      },
    });

    expect(dayButton(wrapper, '2026-12-08').classes()).toContain(
      'pl-calendar-panel__day--selected',
    );
    await dayButton(wrapper, '2026-12-09').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2026-12-09']);
    expect(dayButton(wrapper, '2026-12-09').classes()).toContain(
      'pl-calendar-panel__day--selected',
    );
  });

  it('does not select disabled or out-of-range dates', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
        min: '2026-12-05',
        max: '2026-12-20',
        disabledDate: (iso: string) => iso === '2026-12-12',
      },
    });

    await dayButton(wrapper, '2026-12-03').trigger('click');
    await dayButton(wrapper, '2026-12-12').trigger('click');
    await dayButton(wrapper, '2026-12-25').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    await dayButton(wrapper, '2026-12-18').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2026-12-18']);
  });

  it('keeps a tabbable day when defaultPanelDate is in another month', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-26',
        defaultPanelDate: '2026-11-01',
      },
      attachTo: document.body,
    });
    await nextTick();

    expect(dayButton(wrapper, '2026-11-26').exists()).toBe(true);
    const tabbable = wrapper.findAll('.pl-calendar-panel__day[tabindex="0"]');
    expect(tabbable).toHaveLength(1);
    wrapper.unmount();
  });

  it('moves focus with arrow keys and selects with Enter', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
      },
      attachTo: document.body,
    });

    const day = dayButton(wrapper, '2026-12-10');
    await day.trigger('focus');
    await wrapper.find('[role="grid"]').trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(dayButton(wrapper, '2026-12-11').attributes('tabindex')).toBe('0');

    await wrapper.find('[role="grid"]').trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2026-12-11']);

    await wrapper.find('[role="grid"]').trigger('keydown', { key: 'Home' });
    await wrapper.find('[role="grid"]').trigger('keydown', { key: 'End' });
    await wrapper.find('[role="grid"]').trigger('keydown', { key: 'PageUp' });
    expect(wrapper.emitted('panel-change')?.at(-1)).toEqual([{ year: 2026, month: 11 }]);
    wrapper.unmount();
  });

  it('changes month with navigation buttons and year/month selects', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
      },
    });

    await wrapper.find('.pl-calendar-panel__nav').trigger('click');
    expect(wrapper.emitted('panel-change')?.[0]).toEqual([{ year: 2026, month: 11 }]);
    expect(dayButton(wrapper, '2026-11-10').exists()).toBe(true);

    const yearSelect = wrapper.findComponent({ name: 'PlSelect' });
    await yearSelect.vm.$emit('update:modelValue', 2025);
    expect(wrapper.emitted('panel-change')?.at(-1)).toEqual([{ year: 2025, month: 11 }]);
    expect(dayButton(wrapper, '2025-11-10').exists()).toBe(true);
  });

  it('includes out-of-range selected years in the year dropdown', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '1990-05-01',
      },
    });

    const yearSelect = wrapper.findComponent({ name: 'PlSelect' });
    const options = yearSelect.props('options') as Array<{ value: number }>;
    expect(options.some(option => option.value === 1990)).toBe(true);
  });

  it('disables month navigation at min/max boundaries', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        min: '2026-12-01',
        max: '2026-12-31',
      },
    });

    const navs = wrapper.findAll('.pl-calendar-panel__nav');
    expect(navs[0].attributes('disabled')).toBeDefined();
    expect(navs[1].attributes('disabled')).toBeDefined();
  });

  it('clears value from inline footer when clearable', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
        clearable: true,
      },
    });

    const clearBtn = wrapper.findAll('button').find(btn => btn.text() === '清空日期');
    expect(clearBtn).toBeTruthy();
    await clearBtn!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null]);
    expect(wrapper.emitted('clear')).toHaveLength(1);
  });

  it('blocks interaction when disabled, readonly or loading', async () => {
    const disabled = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
        disabled: true,
      },
    });
    await dayButton(disabled, '2026-12-11').trigger('click');
    expect(disabled.emitted('update:modelValue')).toBeUndefined();

    const readonly = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
        readonly: true,
      },
    });
    expect(readonly.find('[role="grid"]').attributes('aria-readonly')).toBe('true');
    await dayButton(readonly, '2026-12-11').trigger('click');
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    await readonly.find('[role="grid"]').trigger('keydown', { key: 'PageUp' });
    expect(readonly.emitted('panel-change')).toBeUndefined();
    await dayButton(readonly, '2026-12-01').trigger('focus');
    await readonly.find('[role="grid"]').trigger('keydown', { key: 'ArrowLeft' });
    expect(readonly.emitted('panel-change')).toBeUndefined();
    expect(dayButton(readonly, '2026-12-01').attributes('tabindex')).toBe('0');

    const loading = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
        loading: true,
      },
    });
    expect(loading.attributes('aria-busy')).toBe('true');
    await dayButton(loading, '2026-12-11').trigger('click');
    expect(loading.emitted('update:modelValue')).toBeUndefined();
  });

  it('guards expose navigation when disabled and ignores unavailable today', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        defaultPanelDate: '2026-12-01',
        disabled: true,
      },
    });
    wrapper.vm.prevMonth();
    wrapper.vm.nextMonth();
    wrapper.vm.goToday();
    expect(wrapper.emitted('panel-change')).toBeUndefined();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    const ranged = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-10',
        min: '2026-12-01',
        max: '2026-12-20',
      },
    });
    ranged.vm.goToday();
    expect(ranged.emitted('update:modelValue')).toBeUndefined();
    expect(ranged.emitted('panel-change')).toBeUndefined();
  });

  it.each<CalendarSize>(['xs', 'small', 'large'])(
    'applies size class for %s',
    (size) => {
      const wrapper = mount(PlCalendar, {
        props: { size, defaultPanelDate: '2026-12-01' },
      });
      expect(wrapper.classes()).toContain(`pl-calendar--${size}`);
      expect(wrapper.find(`.pl-calendar-panel--${size}`).exists()).toBe(true);
    },
  );

  it('keeps unique ids across multiple instances', () => {
    const first = mount(PlCalendar, { props: { defaultPanelDate: '2026-12-01' } });
    const second = mount(PlCalendar, { props: { defaultPanelDate: '2026-12-01' } });
    const firstId = first.find('[role="grid"]').attributes('id');
    const secondId = second.find('[role="grid"]').attributes('id');
    expect(firstId).toBeTruthy();
    expect(secondId).toBeTruthy();
    expect(firstId).not.toBe(secondId);
  });

  it('renders locale-aware year labels and select names', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        locale: 'en-US',
        modelValue: '2026-12-10',
      },
    });
    expect(wrapper.find('[aria-live="polite"]').text()).toBe('December 2026');
    const comboboxes = wrapper.findAll('.pl-select__combobox');
    expect(comboboxes[0].attributes('aria-label')).toBe('Select year');
    expect(comboboxes[1].attributes('aria-label')).toBe('Select month');
  });

  it('renders a hidden native field and inline form attributes', () => {
    const wrapper = mount(PlCalendar, {
      attrs: { id: 'trip-date' },
      props: {
        name: 'tripDate',
        modelValue: '2026-12-10',
      },
    });
    const hidden = wrapper.find('input[type="hidden"]');
    expect(hidden.attributes('name')).toBe('tripDate');
    expect((hidden.element as HTMLInputElement).value).toBe('2026-12-10');
    expect(wrapper.find('#trip-date').exists()).toBe(true);
  });

  it('binds FormItem id, status and skips nested form registration', async () => {
    const onFieldBlur = vi.fn();
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: null,
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: createFormItemContext({ onFieldBlur }),
        },
      },
      attachTo: document.body,
    });

    expect(wrapper.classes()).toContain('pl-calendar--error');
    expect(wrapper.find('#form-calendar').exists()).toBe(true);
    expect(wrapper.find('[role="grid"]').attributes('aria-labelledby')).toBe(
      'form-calendar-label',
    );
    expect(wrapper.find('[role="grid"]').attributes('aria-required')).toBe('true');

    const day = dayButton(wrapper, '2026-12-26');
    (day.element as HTMLElement).focus();
    (day.element as HTMLElement).blur();
    await wrapper.trigger('focusout', { relatedTarget: document.body });
    await nextTick();
    expect(onFieldBlur).toHaveBeenCalled();
    wrapper.unmount();
  });

  it('renders picker mode with input trigger and opens the panel', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        modelValue: '2026-12-26',
        placeholder: '请选择日期',
      },
      attachTo: document.body,
    });

    expect(wrapper.classes()).toContain('pl-calendar--picker');
    const input = wrapper.find('input.pl-input__inner');
    expect(input.exists()).toBe(true);
    expect((input.element as HTMLInputElement).value).toBe('2026-12-26');
    expect(input.attributes('aria-haspopup')).toBe('dialog');
    expect(input.attributes('aria-expanded')).toBe('false');
    expect(input.attributes('aria-controls')).toBeTruthy();

    await wrapper.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true);
    expect(wrapper.find('[role="grid"]').exists()).toBe(true);

    await dayButton(wrapper, '2026-12-18').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2026-12-18']);
    expect(wrapper.emitted('visible-change')?.at(-1)).toEqual([false]);
    wrapper.unmount();
  });

  it('does not open the picker when clearing the value', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        clearable: true,
        modelValue: '2026-12-26',
      },
      attachTo: document.body,
    });

    const clearBtn = wrapper.find('.pl-calendar__clear');
    expect(clearBtn.exists()).toBe(true);
    await clearBtn.trigger('click');
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null]);
    expect(wrapper.emitted('visible-change')).toBeUndefined();
    expect(wrapper.find('.pl-calendar--open').exists()).toBe(false);
    wrapper.unmount();
  });

  it('does not open a readonly picker and keeps editable input focused', async () => {
    const readonly = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        readonly: true,
        modelValue: '2026-12-26',
      },
      attachTo: document.body,
    });
    await readonly.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    expect(readonly.emitted('visible-change')).toBeUndefined();
    readonly.unmount();

    const editable = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        editable: true,
        modelValue: '2026-12-26',
      },
      attachTo: document.body,
    });
    const input = editable.find('input.pl-input__inner');
    (input.element as HTMLInputElement).focus();
    await editable.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    expect(editable.emitted('visible-change')?.[0]).toEqual([true]);
    expect(document.activeElement).toBe(input.element);
    editable.unmount();
  });

  it('does not validate the form when opening the picker moves focus', async () => {
    const onFieldBlur = vi.fn();
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        modelValue: null,
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: createFormItemContext({ onFieldBlur }),
        },
      },
      attachTo: document.body,
    });

    const input = wrapper.find('input.pl-input__inner');
    (input.element as HTMLInputElement).focus();
    await wrapper.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    await input.trigger('blur');
    expect(onFieldBlur).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it('restores trigger focus after Escape closes the picker', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        modelValue: '2026-12-26',
      },
      attachTo: document.body,
    });

    await wrapper.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);

    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await nextTick();
    await nextTick();
    expect(wrapper.emitted('visible-change')?.at(-1)).toEqual([false]);
    expect(document.activeElement).toBe(wrapper.find('input.pl-input__inner').element);
    wrapper.unmount();
  });

  it('parses editable ISO input on enter and rolls back invalid values', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        editable: true,
        modelValue: '2026-12-01',
      },
    });

    const input = wrapper.findComponent({ name: 'PlInput' });
    await wrapper.find('input.pl-input__inner').setValue('2026-12-08');
    await input.vm.$emit('enter', new KeyboardEvent('keydown', { key: 'Enter' }));
    await nextTick();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2026-12-08']);

    await wrapper.setProps({ modelValue: '2026-12-08' });
    await wrapper.find('input.pl-input__inner').setValue('not-a-date');
    await input.vm.$emit('blur', new FocusEvent('blur'));
    await nextTick();
    expect((wrapper.find('input.pl-input__inner').element as HTMLInputElement).value)
      .toBe('2026-12-08');
  });

  it('starts week on Sunday when firstDayOfWeek is 0', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        firstDayOfWeek: 0,
        defaultPanelDate: '2026-12-01',
      },
    });
    expect(wrapper.findAll('[role="columnheader"]')[0].text()).toMatch(/日|Sun/);
  });

  it('renders custom date slot content', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-12-26',
        defaultPanelDate: '2026-12-01',
      },
      slots: {
        date: ({ date }: { date: { day: number } }) => `${date.day}!`,
      },
    });

    expect(dayButton(wrapper, '2026-12-26').text()).toContain('26!');
  });

  it('clamps year selection to a valid month and disables out-of-range months', async () => {
    const wrapper = mount(PlCalendar, {
      props: {
        modelValue: '2026-02-10',
        min: '2025-06-01',
        max: '2026-03-31',
      },
    });

    const monthSelect = wrapper.findAllComponents({ name: 'PlSelect' })[1];
    const monthOptions = monthSelect.props('options') as Array<{
      value: number;
      disabled?: boolean;
    }>;
    expect(monthOptions.find(option => option.value === 4)?.disabled).toBe(true);
    expect(monthOptions.find(option => option.value === 2)?.disabled).toBe(false);

    const yearSelect = wrapper.findComponent({ name: 'PlSelect' });
    await yearSelect.vm.$emit('update:modelValue', 2025);
    expect(wrapper.emitted('panel-change')?.at(-1)).toEqual([{ year: 2025, month: 6 }]);
    expect(dayButton(wrapper, '2025-06-10').exists()).toBe(true);
  });

  it('does not restore trigger focus or skip validation when dismissing by outside click', async () => {
    const onFieldBlur = vi.fn();
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        modelValue: null,
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: createFormItemContext({ onFieldBlur }),
        },
      },
      attachTo: document.body,
    });

    const input = wrapper.find('input.pl-input__inner');
    (input.element as HTMLInputElement).focus();
    await wrapper.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    expect(wrapper.emitted('visible-change')?.[0]).toEqual([true]);

    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await nextTick();
    await nextTick();
    expect(wrapper.emitted('visible-change')?.at(-1)).toEqual([false]);
    expect(document.activeElement).not.toBe(input.element);
    expect(onFieldBlur).toHaveBeenCalled();
    wrapper.unmount();
  });

  it('closes the editable picker on Tab and commits the draft', async () => {
    const onFieldBlur = vi.fn();
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        editable: true,
        modelValue: '2026-12-01',
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: createFormItemContext({ onFieldBlur }),
        },
      },
      attachTo: document.body,
    });

    const input = wrapper.find('input.pl-input__inner');
    (input.element as HTMLInputElement).focus();
    await wrapper.find('.pl-calendar__trigger').trigger('click');
    await nextTick();
    await input.setValue('2026-12-08');
    await wrapper.find('.pl-calendar__trigger').trigger('keydown', { key: 'Tab' });
    await input.trigger('blur');
    await wrapper.trigger('focusout', { relatedTarget: document.body });
    await nextTick();
    await nextTick();
    expect(wrapper.emitted('visible-change')?.at(-1)).toEqual([false]);
    expect(wrapper.emitted('update:modelValue')).toEqual([['2026-12-08']]);
    expect(wrapper.emitted('change')).toEqual([['2026-12-08']]);
    expect(onFieldBlur).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it('does not re-emit unchanged draft or duplicate blur validation on closed blur', async () => {
    const onFieldBlur = vi.fn();
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        editable: true,
        modelValue: '2026-12-08',
      },
      global: {
        provide: {
          [FORM_ITEM_SHARED_CONTEXT_KEY as symbol]: createFormItemContext({ onFieldBlur }),
        },
      },
      attachTo: document.body,
    });

    const input = wrapper.find('input.pl-input__inner');
    await input.trigger('focus');
    await input.setValue(' 2026-12-08 ');
    await input.trigger('blur');
    await wrapper.trigger('focusout', { relatedTarget: document.body });
    await nextTick();
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();
    expect(onFieldBlur).toHaveBeenCalledTimes(1);
    expect((input.element as HTMLInputElement).value).toBe('2026-12-08');
    wrapper.unmount();
  });

  it('resets only uncontrolled values on native form reset', async () => {
    const uncontrolled = mount({
      components: { PlCalendar },
      template: `
        <form>
          <PlCalendar name="trip" default-value="2026-12-08" />
        </form>
      `,
    }, { attachTo: document.body });
    const uncontrolledCalendar = uncontrolled.findComponent(PlCalendar);
    await dayButton(uncontrolledCalendar, '2026-12-18').trigger('click');
    expect(dayButton(uncontrolledCalendar, '2026-12-18').classes()).toContain(
      'pl-calendar-panel__day--selected',
    );
    uncontrolled.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(dayButton(uncontrolledCalendar, '2026-12-08').classes()).toContain(
      'pl-calendar-panel__day--selected',
    );
    uncontrolled.unmount();

    const controlled = mount({
      components: { PlCalendar },
      template: `
        <form>
          <PlCalendar name="trip" model-value="2026-12-18" />
        </form>
      `,
    }, { attachTo: document.body });
    const controlledCalendar = controlled.findComponent(PlCalendar);
    controlled.find('form').element.dispatchEvent(new Event('reset'));
    await nextTick();
    expect(controlledCalendar.emitted('update:modelValue')).toBeUndefined();
    expect(dayButton(controlledCalendar, '2026-12-18').classes()).toContain(
      'pl-calendar-panel__day--selected',
    );
    controlled.unmount();
  });

  it('keeps the clear button when a custom suffix slot is provided', () => {
    const wrapper = mount(PlCalendar, {
      props: {
        inline: false,
        teleported: false,
        clearable: true,
        modelValue: '2026-12-26',
      },
      slots: {
        suffix: '<span class="custom-suffix">suf</span>',
      },
    });
    expect(wrapper.find('.pl-calendar__clear').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
  });
});
