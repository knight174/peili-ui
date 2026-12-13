import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick, ref } from 'vue';
import PlTabs from './tabs.vue';
import PlTabPane from './tab-pane.vue';

function mountBasicTabs(props: Record<string, unknown> = {}) {
  return mount(PlTabs, {
    props,
    slots: {
      default: `
        <PlTabPane name="html" label="HTML">HTML 内容</PlTabPane>
        <PlTabPane name="css" label="CSS">CSS 内容</PlTabPane>
        <PlTabPane name="js" label="JavaScript">JS 内容</PlTabPane>
      `,
    },
    global: {
      components: { PlTabPane },
    },
    attachTo: document.body,
  });
}

describe('PlTabs', () => {
  it('renders tablist, tabs, and tabpanels with proper ARIA semantics', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html' });
    await nextTick();

    const tablist = wrapper.find('[role="tablist"]');
    expect(tablist.exists()).toBe(true);
    expect(tablist.attributes('aria-orientation')).toBe('horizontal');
    expect(tablist.attributes('aria-label')).toBe('标签页');
    expect(tablist.attributes('focusgroup')).toBe('tablist nomemory');

    const tabs = wrapper.findAll('[role="tab"]');
    expect(tabs).toHaveLength(3);
    expect(tabs[0].attributes('aria-selected')).toBe('true');
    expect(tabs[0].attributes('tabindex')).toBe('0');
    expect(tabs[0].attributes('focusgroupstart')).toBe('');
    expect(tabs[1].attributes('aria-selected')).toBe('false');
    expect(tabs[1].attributes('tabindex')).toBe('-1');
    // No aria-controls per modern guidance
    expect(tabs[0].attributes('aria-controls')).toBeUndefined();

    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels).toHaveLength(3);
    expect(panels[0].attributes('aria-labelledby')).toBe(tabs[0].attributes('id'));
    expect(panels[0].attributes('hidden')).toBeUndefined();
    expect(panels[0].attributes('tabindex')).toBe('0');
    expect(panels[1].attributes('hidden')).toBe('until-found');
    expect(panels[1].attributes('tabindex')).toBeUndefined();

    wrapper.unmount();
  });

  it('switches active tab on click and emits update:modelValue, change, and tab-click', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html' });
    await nextTick();

    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[1].trigger('click');

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['css']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['css']);
    expect(wrapper.emitted('tab-click')?.[0]?.[0]).toBe('css');
    expect(tabs[1].attributes('aria-selected')).toBe('true');
    expect(wrapper.findAll('[role="tabpanel"]')[1].attributes('hidden')).toBeUndefined();

    wrapper.unmount();
  });

  it('supports horizontal arrow keys, Home, End, and loop skipping disabled tabs', async () => {
    const wrapper = mount(PlTabs, {
      props: { defaultValue: 'a' },
      slots: {
        default: `
          <PlTabPane name="a" label="A">Panel A</PlTabPane>
          <PlTabPane name="b" label="B" disabled>Panel B</PlTabPane>
          <PlTabPane name="c" label="C">Panel C</PlTabPane>
        `,
      },
      global: { components: { PlTabPane } },
      attachTo: document.body,
    });
    await nextTick();

    const tabs = wrapper.findAll('[role="tab"]');
    (tabs[0].element as HTMLButtonElement).focus();

    // ArrowRight skips disabled tab B -> activates C
    await tabs[0].trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(tabs[2].attributes('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[2].element);

    // ArrowRight wraps around to A
    await tabs[2].trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(tabs[0].attributes('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[0].element);

    // End jumps to last enabled tab C
    await tabs[0].trigger('keydown', { key: 'End' });
    await nextTick();
    expect(tabs[2].attributes('aria-selected')).toBe('true');

    // Home jumps to first enabled tab A
    await tabs[2].trigger('keydown', { key: 'Home' });
    await nextTick();
    expect(tabs[0].attributes('aria-selected')).toBe('true');

    wrapper.unmount();
  });

  it('supports vertical orientation with ArrowDown and ArrowUp', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html', position: 'left' });
    await nextTick();

    expect(wrapper.find('[role="tablist"]').attributes('aria-orientation')).toBe('vertical');
    const tabs = wrapper.findAll('[role="tab"]');
    (tabs[0].element as HTMLButtonElement).focus();

    await tabs[0].trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(tabs[1].attributes('aria-selected')).toBe('true');

    await tabs[1].trigger('keydown', { key: 'ArrowUp' });
    await nextTick();
    expect(tabs[0].attributes('aria-selected')).toBe('true');

    wrapper.unmount();
  });

  it('supports manual activation mode (arrows focus without selecting until click)', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html', activation: 'manual' });
    await nextTick();

    const tabs = wrapper.findAll('[role="tab"]');
    (tabs[0].element as HTMLButtonElement).focus();

    await tabs[0].trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(document.activeElement).toBe(tabs[1].element);
    expect(tabs[0].attributes('aria-selected')).toBe('true');
    expect(tabs[1].attributes('aria-selected')).toBe('false');

    await tabs[1].trigger('click');
    await nextTick();
    expect(tabs[1].attributes('aria-selected')).toBe('true');

    wrapper.unmount();
  });

  it('syncs active tab when beforematch fires on a hidden="until-found" panel', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html' });
    await nextTick();

    const panels = wrapper.findAll('[role="tabpanel"]');
    await panels[2].trigger('beforematch');
    await nextTick();

    expect(wrapper.findAll('[role="tab"]')[2].attributes('aria-selected')).toBe('true');
    expect(wrapper.emitted('change')?.[0]).toEqual(['js']);

    wrapper.unmount();
  });

  it('blocks switching when disabled, loading, or beforeLeave returns false', async () => {
    const beforeLeave = vi.fn().mockResolvedValue(false);
    const wrapper = mountBasicTabs({ defaultValue: 'html', beforeLeave });
    await nextTick();

    await wrapper.findAll('[role="tab"]')[1].trigger('click');
    await nextTick();
    expect(beforeLeave).toHaveBeenCalledWith('css', 'html');
    expect(wrapper.findAll('[role="tab"]')[0].attributes('aria-selected')).toBe('true');

    await wrapper.setProps({ beforeLeave: undefined, loading: true });
    expect(wrapper.find('.pl-tabs').attributes('aria-busy')).toBe('true');
    await wrapper.findAll('[role="tab"]')[1].trigger('click');
    expect(wrapper.emitted('change')).toBeUndefined();

    wrapper.unmount();
  });

  it('supports closable and addable tabs without nesting buttons', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html', closable: true, addable: true });
    await nextTick();

    const closeButtons = wrapper.findAll('.pl-tabs__close');
    expect(closeButtons).toHaveLength(3);
    // Ensure close button is not nested inside role="tab" button
    expect(wrapper.find('[role="tab"] .pl-tabs__close').exists()).toBe(false);
    // Close buttons stay out of tab order so roving tabindex is preserved
    expect(closeButtons[0].attributes('tabindex')).toBe('-1');

    await closeButtons[1].trigger('click');
    expect(wrapper.emitted('tab-remove')?.[0]).toEqual(['css']);

    const tabs = wrapper.findAll('[role="tab"]');
    (tabs[0].element as HTMLButtonElement).focus();
    await tabs[0].trigger('keydown', { key: 'Delete' });
    expect(wrapper.emitted('tab-remove')?.[1]).toEqual(['html']);
    await nextTick();
    // Parent did not unmount the pane — focus must stay put
    expect(document.activeElement).toBe(tabs[0].element);

    await wrapper.find('.pl-tabs__add').trigger('click');
    expect(wrapper.emitted('tab-add')).toHaveLength(1);

    wrapper.unmount();
  });

  it('moves focus to a neighbor only after the closed tab actually unmounts', async () => {
    const panes = ref([
      { name: 'html', label: 'HTML' },
      { name: 'css', label: 'CSS' },
      { name: 'js', label: 'JavaScript' },
    ]);
    const active = ref('html');
    const wrapper = mount({
      components: { PlTabs, PlTabPane },
      setup() {
        function onRemove(name: string | number) {
          const idx = panes.value.findIndex((item) => item.name === name);
          if (idx < 0) {
            return;
          }
          panes.value.splice(idx, 1);
          if (active.value === name) {
            const nextPane = panes.value[idx] ?? panes.value[idx - 1];
            active.value = nextPane?.name ?? '';
          }
        }
        return { panes, active, onRemove };
      },
      template: `
        <PlTabs v-model="active" closable @tab-remove="onRemove">
          <PlTabPane
            v-for="pane in panes"
            :key="pane.name"
            :name="pane.name"
            :label="pane.label"
          >
            {{ pane.label }}
          </PlTabPane>
        </PlTabs>
      `,
    }, { attachTo: document.body });
    await nextTick();

    const tabs = wrapper.findAll('[role="tab"]');
    (tabs[0].element as HTMLButtonElement).focus();
    await tabs[0].trigger('keydown', { key: 'Delete' });
    await nextTick();

    expect(wrapper.findAll('[role="tab"]')).toHaveLength(2);
    expect(document.activeElement).toBe(wrapper.findAll('[role="tab"]')[0].element);
    expect(active.value).toBe('css');

    wrapper.unmount();
  });

  it('does not steal focus when parent intercepts tab removal', async () => {
    const wrapper = mountBasicTabs({ defaultValue: 'html', closable: true });
    await nextTick();

    const tabs = wrapper.findAll('[role="tab"]');
    (tabs[1].element as HTMLButtonElement).focus();
    await wrapper.findAll('.pl-tabs__close')[1].trigger('click');
    await nextTick();

    expect(wrapper.emitted('tab-remove')?.[0]).toEqual(['css']);
    expect(wrapper.findAll('[role="tab"]')).toHaveLength(3);
    expect(document.activeElement).toBe(tabs[1].element);

    wrapper.unmount();
  });

  it('uses unique id prefixes across multiple Tabs instances', async () => {
    const wrapper = mount({
      components: { PlTabs, PlTabPane },
      template: `
        <div>
          <PlTabs default-value="a">
            <PlTabPane name="a" label="A">A</PlTabPane>
          </PlTabs>
          <PlTabs default-value="b">
            <PlTabPane name="b" label="B">B</PlTabPane>
          </PlTabs>
        </div>
      `,
    });
    await nextTick();

    const tabIds = wrapper.findAll('[role="tab"]').map((tab) => tab.attributes('id') ?? '');
    expect(tabIds[0]).toBeTruthy();
    expect(tabIds[1]).toBeTruthy();
    expect(tabIds[0].split('-tab-')[0]).not.toBe(tabIds[1].split('-tab-')[0]);
  });

  it('swallows beforeLeave rejections without unhandled promise errors', async () => {
    const beforeLeave = vi.fn().mockRejectedValue(new Error('blocked'));
    const wrapper = mountBasicTabs({ defaultValue: 'html', beforeLeave });
    await nextTick();

    await wrapper.findAll('[role="tab"]')[1].trigger('click');
    await nextTick();

    expect(beforeLeave).toHaveBeenCalled();
    expect(wrapper.findAll('[role="tab"]')[0].attributes('aria-selected')).toBe('true');
    expect(wrapper.emitted('change')).toBeUndefined();

    wrapper.unmount();
  });

  it('supports variants, sizes, stretch, lazy, and destroyInactive', async () => {
    const active = ref('a');
    const wrapper = mount({
      components: { PlTabs, PlTabPane },
      setup() {
        return { active };
      },
      template: `
        <PlTabs v-model="active" variant="segmented" size="large" stretch destroy-inactive>
          <PlTabPane name="a" label="A"><span class="pane-a">A</span></PlTabPane>
          <PlTabPane name="b" label="B" lazy><span class="pane-b">B</span></PlTabPane>
        </PlTabs>
      `,
    });
    await nextTick();

    expect(wrapper.find('.pl-tabs').classes()).toContain('pl-tabs--segmented');
    expect(wrapper.find('.pl-tabs').classes()).toContain('pl-tabs--large');
    expect(wrapper.find('.pl-tabs').classes()).toContain('pl-tabs--stretch');
    expect(wrapper.find('.pane-a').exists()).toBe(true);
    expect(wrapper.find('.pane-b').exists()).toBe(false);

    active.value = 'b';
    await nextTick();
    expect(wrapper.find('.pane-a').exists()).toBe(false);
    expect(wrapper.find('.pane-b').exists()).toBe(true);
  });
});
