import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import PlCollapse from './collapse.vue';
import PlCollapseItem from './collapse-item.vue';

function mountCollapse(props: Record<string, unknown> = {}) {
  return mount(PlCollapse, {
    props,
    slots: {
      default: `
        <PlCollapseItem name="1" title="面板一">内容一</PlCollapseItem>
        <PlCollapseItem name="2" title="面板二">内容二</PlCollapseItem>
        <PlCollapseItem name="3" title="面板三">内容三</PlCollapseItem>
      `,
    },
    global: {
      components: { PlCollapseItem },
    },
  });
}

describe('PlCollapse / PlAccordion', () => {
  it('renders native details/summary elements and toggles multiple panels by default', async () => {
    const wrapper = mountCollapse({ defaultValue: ['1'] });
    await nextTick();

    const detailsList = wrapper.findAll('details');
    expect(detailsList).toHaveLength(3);
    expect(detailsList[0].attributes('open')).toBeDefined();
    expect(detailsList[1].attributes('open')).toBeUndefined();

    await wrapper.findAll('summary')[1].trigger('click');
    await nextTick();

    expect(detailsList[0].attributes('open')).toBeDefined();
    expect(detailsList[1].attributes('open')).toBeDefined();
    expect(wrapper.emitted('change')?.[0]).toEqual([['1', '2']]);
  });

  it('supports exclusive accordion mode with shared details name attribute', async () => {
    const wrapper = mountCollapse({ accordion: true, defaultValue: '1' });
    await nextTick();

    const detailsList = wrapper.findAll('details');
    const groupName = detailsList[0].attributes('name');
    expect(groupName).toBeTruthy();
    expect(detailsList[1].attributes('name')).toBe(groupName);
    expect(detailsList[0].attributes('open')).toBeDefined();

    await wrapper.findAll('summary')[1].trigger('click');
    await nextTick();

    expect(detailsList[0].attributes('open')).toBeUndefined();
    expect(detailsList[1].attributes('open')).toBeDefined();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2']);
  });

  it('keeps one item always open when accordion=true and collapsible=false', async () => {
    const wrapper = mountCollapse({ accordion: true, collapsible: false, defaultValue: '1' });
    await nextTick();

    const summaries = wrapper.findAll('summary');
    expect(summaries[0].attributes('aria-disabled')).toBe('true');

    // Clicking the open summary must not close it
    await summaries[0].trigger('click');
    await nextTick();
    expect(wrapper.findAll('details')[0].attributes('open')).toBeDefined();
    expect(wrapper.emitted('change')).toBeUndefined();

    // Clicking another item switches to it and locks the new open item
    await summaries[1].trigger('click');
    await nextTick();
    expect(wrapper.findAll('details')[0].attributes('open')).toBeUndefined();
    expect(wrapper.findAll('details')[1].attributes('open')).toBeDefined();
    expect(summaries[1].attributes('aria-disabled')).toBe('true');
  });

  it('renders custom heading + button + hidden="until-found" when headingAs is specified', async () => {
    const wrapper = mountCollapse({ headingAs: 'h3', defaultValue: ['1'] });
    await nextTick();

    expect(wrapper.find('details').exists()).toBe(false);
    const headings = wrapper.findAll('h3');
    expect(headings).toHaveLength(3);

    const buttons = wrapper.findAll('h3 > button');
    expect(buttons[0].attributes('aria-expanded')).toBe('true');
    expect(buttons[1].attributes('aria-expanded')).toBe('false');
    expect(buttons[0].attributes('aria-controls')).toBeTruthy();
    expect(buttons[0].attributes('id')).toBeTruthy();

    const panels = wrapper.findAll('.pl-collapse-item__panel');
    expect(panels[0].attributes('hidden')).toBeUndefined();
    expect(panels[1].attributes('hidden')).toBe('until-found');
    expect(panels[0].attributes('role')).toBe('region');
    expect(panels[0].attributes('aria-labelledby')).toBe(buttons[0].attributes('id'));
    expect(panels[0].attributes('id')).toBe(buttons[0].attributes('aria-controls'));

    // Syncs on beforematch
    await panels[2].trigger('beforematch');
    await nextTick();
    expect(buttons[2].attributes('aria-expanded')).toBe('true');
  });

  it('keeps unique accordion group names across multiple instances', async () => {
    const wrapper = mount({
      components: { PlCollapse, PlCollapseItem },
      template: `
        <div>
          <PlCollapse accordion default-value="a1">
            <PlCollapseItem name="a1" title="A1">A1</PlCollapseItem>
            <PlCollapseItem name="a2" title="A2">A2</PlCollapseItem>
          </PlCollapse>
          <PlCollapse accordion default-value="b1">
            <PlCollapseItem name="b1" title="B1">B1</PlCollapseItem>
            <PlCollapseItem name="b2" title="B2">B2</PlCollapseItem>
          </PlCollapse>
        </div>
      `,
    });
    await nextTick();

    const groups = wrapper.findAll('details').map((d) => d.attributes('name'));
    expect(groups[0]).toBeTruthy();
    expect(groups[1]).toBe(groups[0]);
    expect(groups[2]).toBeTruthy();
    expect(groups[3]).toBe(groups[2]);
    expect(groups[0]).not.toBe(groups[2]);
  });

  it('does not reject when beforeToggle throws / rejects', async () => {
    const beforeToggle = vi.fn().mockRejectedValue(new Error('blocked'));
    const wrapper = mountCollapse({ beforeToggle });
    await nextTick();

    await wrapper.findAll('summary')[0].trigger('click');
    await nextTick();

    expect(beforeToggle).toHaveBeenCalled();
    expect(wrapper.findAll('details')[0].attributes('open')).toBeUndefined();
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('keeps #extra outside the heading button so nested interactive content is valid', async () => {
    const wrapper = mount({
      components: { PlCollapse, PlCollapseItem },
      template: `
        <PlCollapse heading-as="h3">
          <PlCollapseItem name="1" title="问题一">
            <template #extra>
              <button type="button" class="extra-btn">操作</button>
            </template>
            答案
          </PlCollapseItem>
        </PlCollapse>
      `,
    });
    await nextTick();

    expect(wrapper.find('h3 > button .extra-btn').exists()).toBe(false);
    expect(wrapper.find('.pl-collapse-item__header > .pl-collapse-item__extra .extra-btn').exists()).toBe(true);
  });

  it('does not emit size=default class that would collide with variant=default', async () => {
    const cardDefault = mountCollapse({ variant: 'card', size: 'default' });
    await nextTick();
    expect(cardDefault.find('.pl-collapse').classes()).toContain('pl-collapse--card');
    expect(cardDefault.find('.pl-collapse').classes()).not.toContain('pl-collapse--default');

    const sized = mountCollapse({ variant: 'card', size: 'small' });
    await nextTick();
    expect(sized.find('.pl-collapse').classes()).toContain('pl-collapse--card');
    expect(sized.find('.pl-collapse').classes()).toContain('pl-collapse--small');
  });

  it('places heading-mode end icon after #extra to match details layout order', async () => {
    const wrapper = mount({
      components: { PlCollapse, PlCollapseItem },
      template: `
        <PlCollapse heading-as="h3" icon-position="end">
          <PlCollapseItem name="1" title="问题一">
            <template #prefix>前缀</template>
            <template #extra>
              <span class="extra-label">附加</span>
            </template>
            答案
          </PlCollapseItem>
        </PlCollapse>
      `,
    });
    await nextTick();

    const header = wrapper.find('.pl-collapse-item__header');
    const { children } = header.element;
    expect(children[0].classList.contains('pl-collapse-item__heading')).toBe(true);
    expect(children[1].classList.contains('pl-collapse-item__extra')).toBe(true);
    expect(children[2].classList.contains('pl-collapse-item__icon--end')).toBe(true);
    expect(wrapper.find('h3 > button .pl-collapse-item__icon--end').exists()).toBe(false);
    expect(wrapper.find('h3 > button .pl-collapse-item__prefix').exists()).toBe(true);
  });

  it('respects disabled, loading, and beforeToggle guard', async () => {
    const beforeToggle = vi.fn().mockResolvedValue(false);
    const wrapper = mount(PlCollapse, {
      props: { beforeToggle },
      slots: {
        default: `
          <PlCollapseItem name="a" title="A">A</PlCollapseItem>
          <PlCollapseItem name="b" title="B" disabled>B</PlCollapseItem>
          <PlCollapseItem name="c" title="C" loading>C</PlCollapseItem>
        `,
      },
      global: { components: { PlCollapseItem } },
    });
    await nextTick();

    const summaries = wrapper.findAll('summary');
    await summaries[0].trigger('click');
    await nextTick();
    expect(beforeToggle).toHaveBeenCalledWith('a', true);
    expect(wrapper.findAll('details')[0].attributes('open')).toBeUndefined();

    await summaries[1].trigger('click');
    expect(summaries[1].attributes('aria-disabled')).toBe('true');
    expect(wrapper.findAll('details')[1].attributes('open')).toBeUndefined();

    expect(wrapper.findAll('details')[2].attributes('aria-busy')).toBe('true');
    await summaries[2].trigger('click');
    expect(wrapper.findAll('details')[2].attributes('open')).toBeUndefined();
  });

  it('exposes expandAll and collapseAll and stops propagation on extra slot', async () => {
    const extraClick = vi.fn();
    const wrapper = mount({
      components: { PlCollapse, PlCollapseItem },
      setup() {
        return { extraClick };
      },
      template: `
        <PlCollapse ref="collapseRef" variant="card" size="small" aria-label="常见问题">
          <PlCollapseItem name="1" title="问题一">
            <template #extra>
              <button type="button" class="extra-btn" @click="extraClick">操作</button>
            </template>
            答案一
          </PlCollapseItem>
          <PlCollapseItem name="2" title="问题二">答案二</PlCollapseItem>
        </PlCollapse>
      `,
    });
    await nextTick();

    expect(wrapper.find('section.pl-collapse').exists()).toBe(true);
    expect(wrapper.find('.pl-collapse').classes()).toContain('pl-collapse--card');
    expect(wrapper.find('.pl-collapse').classes()).toContain('pl-collapse--small');

    await wrapper.find('.extra-btn').trigger('click');
    expect(extraClick).toHaveBeenCalledTimes(1);
    expect(wrapper.findAll('details')[0].attributes('open')).toBeUndefined();

    const collapseVm = wrapper.findComponent(PlCollapse).vm as unknown as {
      expandAll: () => void;
      collapseAll: () => void;
    };
    collapseVm.expandAll();
    await nextTick();
    expect(wrapper.findAll('details[open]')).toHaveLength(2);

    collapseVm.collapseAll();
    await nextTick();
    expect(wrapper.findAll('details[open]')).toHaveLength(0);
  });
});
