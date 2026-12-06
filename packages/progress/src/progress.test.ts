import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import PlProgress from './progress.vue';
import type { ProgressSize, ProgressType, ProgressVariant } from './props';

describe('PlProgress', () => {
  it('renders native linear <progress> with clamped percentage and accessible semantics', () => {
    const wrapper = mount(PlProgress, {
      props: { percentage: 64, label: '文件上传进度' },
    });

    expect(wrapper.classes()).toContain('pl-progress');
    expect(wrapper.classes()).toContain('pl-progress--line');
    expect(wrapper.classes()).toContain('pl-progress--block');

    const native = wrapper.find('progress.pl-progress__bar');
    expect(native.exists()).toBe(true);
    expect(native.attributes('value')).toBe('64');
    expect(native.attributes('max')).toBe('100');
    expect(native.attributes('aria-label')).toBe('文件上传进度');
    expect(native.attributes('tabindex')).toBeUndefined();
    expect(native.text()).toBe('');

    const text = wrapper.find('.pl-progress__text');
    expect(text.text()).toBe('64%');
    expect(text.attributes('aria-hidden')).toBe('true');

    const overflow = mount(PlProgress, { props: { percentage: 150 } });
    expect(overflow.find('progress').attributes('value')).toBe('100');
    expect(overflow.classes()).toContain('pl-progress--complete');

    const underflow = mount(PlProgress, { props: { percentage: -20 } });
    expect(underflow.find('progress').attributes('value')).toBe('0');
  });

  it('supports circle and dashboard ring types with synced CSS custom property', () => {
    const types: ProgressType[] = ['circle', 'dashboard'];
    types.forEach(type => {
      const w = mount(PlProgress, {
        props: { type, percentage: 75, width: 120, strokeWidth: 10 },
      });
      expect(w.classes()).toContain(`pl-progress--${type}`);
      expect(w.classes()).not.toContain('pl-progress--block');

      const ring = w.find('progress.pl-progress__ring');
      expect(ring.exists()).toBe(true);
      expect(ring.attributes('value')).toBe('75');
      expect(ring.attributes('style')).toContain('--pl-progress-value: 75');
      expect(w.attributes('style')).toContain('--pl-progress-ring-size: 120px');
      expect(w.attributes('style')).toContain('--pl-progress-ring-thickness: 10px');

      const center = w.find('.pl-progress__ring-content');
      expect(center.exists()).toBe(true);
      expect(center.attributes('aria-hidden')).toBe('true');
      expect(center.text()).toBe('75%');

      if (type === 'dashboard') {
        expect(ring.classes()).toContain('pl-progress__ring--dashboard');
      }
    });
  });

  it('renders all variants, sizes, striped, steps, and text-inside modes', () => {
    const variants: ProgressVariant[] = [
      'default',
      'primary',
      'secondary',
      'success',
      'warning',
      'destructive',
      'info',
    ];
    const sizes: ProgressSize[] = ['xs', 'small', 'default', 'large'];

    variants.forEach(variant => {
      const w = mount(PlProgress, { props: { variant, percentage: 50 } });
      expect(w.classes()).toContain(`pl-progress--${variant}`);
    });

    sizes.forEach(size => {
      const w = mount(PlProgress, { props: { size, percentage: 50 } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-progress--${size}`);
      }
    });

    const styled = mount(PlProgress, {
      props: {
        percentage: 12,
        textInside: true,
        striped: true,
        stripedFlow: true,
        steps: 5,
        strokeWidth: 20,
      },
    });
    expect(styled.classes()).toContain('pl-progress--text-inside');
    expect(styled.classes()).toContain('pl-progress--striped');
    expect(styled.classes()).toContain('pl-progress--striped-flow');
    expect(styled.classes()).toContain('pl-progress--stepped');
    expect(styled.attributes('style')).toContain('--pl-progress-steps: 5');
    expect(styled.find('.pl-progress__inside-text--low').exists()).toBe(true);
    expect(styled.find('.pl-progress__text').exists()).toBe(false);
  });

  it('omits value attribute in indeterminate mode for both line and ring', () => {
    const line = mount(PlProgress, {
      props: { indeterminate: true, percentage: 40, label: '正在同步' },
    });
    expect(line.classes()).toContain('pl-progress--indeterminate');
    expect(line.find('progress').attributes('value')).toBeUndefined();
    expect(line.find('.pl-progress__text').exists()).toBe(false);

    const ring = mount(PlProgress, {
      props: { type: 'circle', indeterminate: true, label: '加载中' },
    });
    expect(ring.find('progress.pl-progress__ring').attributes('value')).toBeUndefined();
    expect(ring.find('.pl-progress__ring-content').exists()).toBe(false);
  });

  it('supports format, aria-valuetext, status icons, polymorphic tag, and slots', () => {
    const formatted = mount(PlProgress, {
      props: {
        percentage: 60,
        format: p => `已完成 ${p / 20}/5 步`,
        as: 'section',
      },
      slots: {
        label: '<span>导入任务</span>',
        prefix: '<span class="pre">开始</span>',
        suffix: '<span class="suf">结束</span>',
      },
    });

    expect(formatted.element.tagName).toBe('SECTION');
    const labelEl = formatted.find('.pl-progress__label');
    const native = formatted.find('progress');
    expect(native.attributes('aria-labelledby')).toBe(labelEl.attributes('id'));
    expect(native.attributes('aria-valuetext')).toBe('已完成 3/5 步');
    expect(formatted.find('.pl-progress__text').text()).toBe('已完成 3/5 步');
    expect(formatted.find('.pre').exists()).toBe(true);
    expect(formatted.find('.suf').exists()).toBe(true);

    const statusIcon = mount(PlProgress, {
      props: { percentage: 100, variant: 'success', showStatusIcon: true },
    });
    expect(statusIcon.find('.pl-progress__status-icon').exists()).toBe(true);

    const ringStatusIcon = mount(PlProgress, {
      props: { type: 'circle', percentage: 100, variant: 'destructive', showStatusIcon: true },
    });
    expect(ringStatusIcon.find('.pl-progress__ring-status-icon').exists()).toBe(true);

    const exposed = formatted.vm as unknown as {
      el: () => HTMLElement | undefined;
      progressEl: () => HTMLProgressElement | undefined;
    };
    expect(exposed.el()).toBe(formatted.element);
    expect(exposed.progressEl()?.tagName).toBe('PROGRESS');
  });
});
