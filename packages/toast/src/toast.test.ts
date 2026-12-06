import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { h, nextTick, ref } from 'vue';
import PlToast from './toast.vue';
import PlToaster from './toaster.vue';
import { resetToastStore, toast, useToast } from './store';
import { resetToastFeatureCache } from './utils';

describe('PlToast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetToastStore();
    resetToastFeatureCache();
  });

  afterEach(() => {
    resetToastStore();
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('renders inline toast with title, description, variant, size and default icon', () => {
    const wrapper = mount(PlToast, {
      props: {
        inline: true,
        title: '保存成功',
        description: '您的更改已同步至云端。',
        variant: 'success',
        size: 'small',
      },
    });

    const root = wrapper.find('.pl-toast');
    expect(root.exists()).toBe(true);
    expect(root.classes()).toContain('pl-toast--success');
    expect(root.classes()).toContain('pl-toast--small');
    expect(root.classes()).toContain('pl-toast--inline');
    expect(root.attributes('popover')).toBeUndefined();
    expect(wrapper.find('.pl-toast__title').text()).toBe('保存成功');
    expect(wrapper.find('.pl-toast__description').text()).toBe('您的更改已同步至云端。');
    expect(wrapper.find('.pl-toast__icon').exists()).toBe(true);
    expect(wrapper.find('.pl-toast__close').attributes('aria-label')).toBe('关闭通知');
  });

  it('supports all variants, sizes, block layout, and hiding icon or close button', () => {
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
    const sizes = ['xs', 'small', 'default', 'large'] as const;

    variants.forEach((variant) => {
      const w = mount(PlToast, {
        props: { inline: true, variant, title: variant },
      });
      expect(w.find('.pl-toast').classes()).toContain(`pl-toast--${variant}`);
      w.unmount();
    });

    sizes.forEach((size) => {
      const w = mount(PlToast, {
        props: { inline: true, size, title: size, block: true, showIcon: false, closable: false },
      });
      const el = w.find('.pl-toast');
      expect(el.classes()).toContain(`pl-toast--${size}`);
      expect(el.classes()).toContain('pl-toast--block');
      expect(w.find('.pl-toast__icon').exists()).toBe(false);
      expect(w.find('.pl-toast__close').exists()).toBe(false);
      w.unmount();
    });
  });

  it('renders custom slots (#title, #default, #prefix, #suffix, #close, #loading)', () => {
    const wrapper = mount(PlToast, {
      props: { inline: true },
      slots: {
        title: () => '自定义标题',
        default: () => '自定义描述正文',
        prefix: () => h('span', { class: 'custom-prefix' }, 'P'),
        suffix: () => h('button', { class: 'custom-suffix', type: 'button' }, '撤销'),
        close: () => h('span', { class: 'custom-close' }, 'X'),
      },
    });

    expect(wrapper.find('.pl-toast__title').text()).toBe('自定义标题');
    expect(wrapper.find('.pl-toast__description').text()).toBe('自定义描述正文');
    expect(wrapper.find('.custom-prefix').exists()).toBe(true);
    expect(wrapper.find('.custom-suffix').exists()).toBe(true);
    expect(wrapper.find('.custom-close').exists()).toBe(true);

    const loadingWrapper = mount(PlToast, {
      props: { inline: true, loading: true, title: '上传中' },
      slots: {
        loading: () => h('span', { class: 'custom-loader' }, 'L'),
      },
    });
    expect(loadingWrapper.find('.custom-loader').exists()).toBe(true);
  });

  it('uses popover="manual" and popovertargetaction="hide" in standalone floating mode', async () => {
    const wrapper = mount(PlToast, {
      props: {
        modelValue: true,
        title: '系统提醒',
        placement: 'bottom-start',
      },
    });
    await nextTick();

    const root = wrapper.find('.pl-toast');
    expect(root.attributes('popover')).toBe('manual');
    expect(root.classes()).toContain('pl-toast--standalone');
    expect(root.classes()).toContain('pl-toast--placement-bottom-start');
    expect(root.attributes('data-open')).toBe('true');

    const closeBtn = wrapper.find('.pl-toast__close');
    expect(closeBtn.attributes('popovertarget')).toBe(root.attributes('id'));
    expect(closeBtn.attributes('popovertargetaction')).toBe('hide');
  });

  it('supports polymorphism via as, #trigger with asChild, and target="_blank" rel auto-fill', async () => {
    const wrapper = mount(PlToast, {
      props: {
        as: 'article',
        asChild: true,
        title: '新版本已发布',
        href: 'https://example.com/release',
        target: '_blank',
      },
      slots: {
        trigger: () => h('button', { type: 'button', class: 'my-trigger' }, '查看提醒'),
      },
    });

    // asChild 不应额外包裹 .pl-toast__trigger span
    expect(wrapper.find('.pl-toast__trigger').exists()).toBe(false);
    const triggerBtn = wrapper.find('.my-trigger');
    expect(triggerBtn.exists()).toBe(true);
    expect(triggerBtn.attributes('aria-expanded')).toBe('false');

    await triggerBtn.trigger('click');
    await nextTick();

    const toastEl = wrapper.find('article.pl-toast');
    expect(toastEl.exists()).toBe(true);
    expect(triggerBtn.attributes('aria-expanded')).toBe('true');

    const link = wrapper.find('a.pl-toast__action');
    expect(link.attributes('href')).toBe('https://example.com/release');
    expect(link.attributes('target')).toBe('_blank');
    expect(link.attributes('rel')).toBe('noopener noreferrer');
  });

  it('guards interactions and sets ARIA attributes when loading or disabled', async () => {
    const onAction = vi.fn();
    const loadingWrapper = mount(PlToast, {
      props: {
        modelValue: true,
        loading: true,
        title: '正在导出数据',
        duration: 1000,
        action: { label: '取消', onClick: onAction },
      },
    });
    await nextTick();

    const loadingEl = loadingWrapper.find('.pl-toast');
    expect(loadingEl.attributes('aria-busy')).toBe('true');
    expect(loadingWrapper.find('.pl-toast__spinner').exists()).toBe(true);
    expect(loadingWrapper.find('.pl-toast__close').attributes('disabled')).toBeDefined();
    expect(loadingWrapper.find('.pl-toast__action').attributes('disabled')).toBeDefined();

    await loadingWrapper.find('.pl-toast__close').trigger('click');
    await loadingWrapper.find('.pl-toast__action').trigger('click');
    await loadingEl.trigger('keydown', { key: 'Escape' });
    vi.advanceTimersByTime(5000);
    expect(onAction).not.toHaveBeenCalled();
    expect(loadingWrapper.emitted('close')).toBeUndefined();

    const disabledWrapper = mount(PlToast, {
      props: {
        modelValue: true,
        disabled: true,
        title: '已禁用通知',
        action: { label: '重试', onClick: onAction },
      },
    });
    await nextTick();
    expect(disabledWrapper.find('.pl-toast').attributes('aria-disabled')).toBe('true');
    await disabledWrapper.find('.pl-toast__close').trigger('click');
    await disabledWrapper.find('.pl-toast__action').trigger('click');
    expect(onAction).not.toHaveBeenCalled();
    expect(disabledWrapper.emitted('close')).toBeUndefined();
  });

  it('handles auto-dismiss, persistent mode, hover pause, and focus pause', async () => {
    const wrapper = mount(PlToast, {
      attachTo: document.body,
      props: {
        defaultOpen: true,
        title: '自动关闭测试',
        duration: 2000,
        showProgress: true,
      },
    });
    await nextTick();

    expect(wrapper.find('.pl-toast__progress').exists()).toBe(true);
    expect(wrapper.find('.pl-toast').attributes('style')).toContain('--pl-toast-duration: 2000ms');

    // 前进 1000ms 后悬停暂停
    vi.advanceTimersByTime(1000);
    await wrapper.find('.pl-toast').trigger('mouseenter');
    expect(wrapper.find('.pl-toast').classes()).toContain('pl-toast--paused');

    vi.advanceTimersByTime(3000);
    expect(wrapper.emitted('close')).toBeUndefined();

    // 移出恢复剩余约 1000ms，但在 500ms 时将焦点移入关闭按钮以暂停关闭
    await wrapper.find('.pl-toast').trigger('mouseleave');
    vi.advanceTimersByTime(500);
    const closeBtn = wrapper.find('.pl-toast__close').element as HTMLButtonElement;
    closeBtn.focus();
    await wrapper.find('.pl-toast').trigger('focusin');
    vi.advanceTimersByTime(5000);
    expect(wrapper.emitted('close')).toBeUndefined();

    // 焦点移出后恢复并在剩余时间结束后自动关闭
    closeBtn.blur();
    await wrapper.find('.pl-toast').trigger('focusout', { relatedTarget: null });
    vi.advanceTimersByTime(1000);
    expect(wrapper.emitted('close')?.[0]).toEqual(['timeout']);

    wrapper.unmount();
  });

  it('never auto-dismisses when persistent is true or duration is 0', async () => {
    const w1 = mount(PlToast, {
      props: { defaultOpen: true, title: '常驻通知', persistent: true, duration: 1000 },
    });
    const w2 = mount(PlToast, {
      props: { defaultOpen: true, title: '零时长常驻', duration: 0 },
    });
    await nextTick();

    vi.advanceTimersByTime(10000);
    expect(w1.emitted('close')).toBeUndefined();
    expect(w2.emitted('close')).toBeUndefined();
  });

  it('keeps inline toasts permanently visible by default unless duration is explicitly passed', async () => {
    const wStatic = mount(PlToast, {
      props: { inline: true, title: '内嵌常驻' },
    });
    const wTimed = mount(PlToast, {
      props: { inline: true, title: '内嵌定时', duration: 1500 },
    });
    await nextTick();

    vi.advanceTimersByTime(10000);
    await nextTick();
    expect(wStatic.find('.pl-toast').exists()).toBe(true);
    expect(wStatic.emitted('close')).toBeUndefined();
    expect(wTimed.emitted('close')?.[0]).toEqual(['timeout']);
  });

  it('invokes action callback and respects closeOnClick / returning false', async () => {
    const keepOpen = vi.fn(() => false);
    const wKeep = mount(PlToast, {
      props: {
        defaultOpen: true,
        title: '保留',
        action: { label: '校验', onClick: keepOpen },
      },
    });
    await nextTick();
    await wKeep.find('.pl-toast__action').trigger('click');
    await nextTick();
    expect(keepOpen).toHaveBeenCalledTimes(1);
    expect(wKeep.emitted('action')).toHaveLength(1);
    expect(wKeep.emitted('close')).toBeUndefined();

    const closeAction = vi.fn();
    const wClose = mount(PlToast, {
      props: {
        defaultOpen: true,
        title: '撤回操作',
        action: { label: '撤销', onClick: closeAction },
      },
    });
    await nextTick();
    await wClose.find('.pl-toast__action').trigger('click');
    await nextTick();
    expect(closeAction).toHaveBeenCalledTimes(1);
    expect(wClose.emitted('close')?.[0]).toEqual(['action']);
  });

  it('closes on Escape key when focused and supports exposed open/close methods', async () => {
    const wrapper = mount(PlToast, {
      props: { title: '快捷键关闭' },
    });

    const exposed = wrapper.vm as unknown as {
      open: () => void;
      close: (reason?: string) => void;
      visible: boolean;
    };

    expect(exposed.visible).toBe(false);
    exposed.open();
    await nextTick();
    expect(exposed.visible).toBe(true);

    await wrapper.find('.pl-toast').trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(wrapper.emitted('close')?.[0]).toEqual(['escape']);
    expect(exposed.visible).toBe(false);
  });

  it('announces via document.ariaNotify with visible text only and appends action hint', async () => {
    const ariaNotifySpy = vi.fn();
    Object.defineProperty(document, 'ariaNotify', {
      configurable: true,
      writable: true,
      value: ariaNotifySpy,
    });

    const wrapper = mount(PlToast, {
      props: {
        defaultOpen: true,
        title: '文件已删除',
        description: '已移至回收站',
        priority: 'assertive',
        action: { label: '撤销' },
      },
    });
    await nextTick();

    expect(ariaNotifySpy).toHaveBeenCalledWith(
      '文件已删除：已移至回收站，包含可执行操作',
      { priority: 'high' },
    );

    wrapper.unmount();
    delete (document as unknown as Record<string, unknown>).ariaNotify;
  });

  it('falls back to pre-mounted ARIA live region with context label when ariaNotify is absent', async () => {
    delete (document as unknown as Record<string, unknown>).ariaNotify;

    const wrapper = mount(PlToast, {
      props: {
        defaultOpen: true,
        title: '草稿已自动保存',
        priority: 'polite',
      },
    });
    await nextTick();
    vi.advanceTimersByTime(30);
    await nextTick();

    const livePolite = wrapper.find('[aria-live="polite"]');
    expect(livePolite.exists()).toBe(true);
    expect(livePolite.text()).toBe('草稿已自动保存');
    expect(wrapper.find('p.pl-toast__sr-only').text()).toBe('屏幕阅读器通知播报');
  });
});

describe('PlToaster & Imperative toast API', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetToastStore();
    resetToastFeatureCache();
  });

  afterEach(() => {
    resetToastStore();
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('renders accessible region, Top Layer viewport, placement, and inherits group props', async () => {
    const wrapper = mount({
      components: { PlToaster, PlToast },
      template: `
        <PlToaster
          placement="bottom"
          label="全局通知"
          variant="info"
          size="small"
          :duration="0"
          :offset="24"
          :gap="12"
        >
          <PlToast :default-open="true" title="继承默认" />
          <PlToast :default-open="true" title="子级覆盖" variant="warning" size="large" />
        </PlToaster>
      `,
    });
    await nextTick();

    const region = wrapper.find('[role="region"]');
    expect(region.exists()).toBe(true);
    expect(region.attributes('aria-label')).toBe('全局通知');

    const viewport = wrapper.find('.pl-toaster');
    expect(viewport.attributes('popover')).toBe('manual');
    expect(viewport.classes()).toContain('pl-toaster--bottom');
    expect(viewport.attributes('data-open')).toBe('true');
    expect(viewport.attributes('style')).toContain('--pl-toast-viewport-offset: 24px');
    expect(viewport.attributes('style')).toContain('--pl-toast-stack-gap: 12px');

    const toasts = wrapper.findAll('.pl-toast');
    expect(toasts).toHaveLength(2);
    expect(toasts[0].classes()).toContain('pl-toast--info');
    expect(toasts[0].classes()).toContain('pl-toast--small');
    expect(toasts[1].classes()).toContain('pl-toast--warning');
    expect(toasts[1].classes()).toContain('pl-toast--large');
  });

  it('supports imperative toast(), shorthands, update, dismiss, max limit, and scoped useToast', async () => {
    const wrapper = mount(PlToaster, {
      props: { max: 2, duration: 0 },
    });
    await nextTick();

    const h1 = toast.info('消息 1');
    const h2 = toast.success({ title: '消息 2', description: '已完成' });
    await nextTick();

    expect(wrapper.findAll('.pl-toast')).toHaveLength(2);
    expect(wrapper.findAll('.pl-toast')[0].classes()).toContain('pl-toast--info');
    expect(wrapper.findAll('.pl-toast')[1].classes()).toContain('pl-toast--success');

    // 超出 max=2 时关闭最早的非加载通知
    toast.warning('消息 3');
    await nextTick();
    await nextTick();
    const openToasts = wrapper.findAll('.pl-toast[data-state="open"]');
    expect(openToasts).toHaveLength(2);
    expect(openToasts.map(el => el.find('.pl-toast__title').text())).toEqual(['消息 2', '消息 3']);

    // 原地更新
    h2.update({ title: '消息 2 已更新', variant: 'primary' });
    await nextTick();
    expect(wrapper.text()).toContain('消息 2 已更新');
    expect(wrapper.find('.pl-toast--primary').exists()).toBe(true);

    // 显式关闭与清空
    h1.dismiss();
    toast.clear();
    await nextTick();
    expect(wrapper.findAll('.pl-toast')).toHaveLength(0);

    // 独立作用域 useToast
    const scopedWrapper = mount(PlToaster, {
      props: { toasterId: 'audit', duration: 0 },
    });
    const scoped = useToast('audit');
    scoped.toast.error('权限不足');
    await nextTick();
    expect(scopedWrapper.find('.pl-toast--destructive').exists()).toBe(true);
    expect(wrapper.findAll('.pl-toast')).toHaveLength(0);

    scoped.clear();
    scopedWrapper.unmount();
    wrapper.unmount();
  });

  it('handles toast.promise lifecycle for resolve and reject', async () => {
    const wrapper = mount(PlToaster, { props: { duration: 0 } });
    await nextTick();

    let resolveFn!: (val: string) => void;
    const p1 = new Promise<string>((resolve) => {
      resolveFn = resolve;
    });

    const resultPromise = toast.promise(p1, {
      loading: '正在提交...',
      success: data => ({ title: '提交成功', description: data }),
      error: '提交失败',
    });
    await nextTick();

    expect(wrapper.find('.pl-toast--loading').exists()).toBe(true);
    expect(wrapper.find('.pl-toast__title').text()).toBe('正在提交...');

    resolveFn('编号 #1024');
    const resolved = await resultPromise;
    await nextTick();

    expect(resolved).toBe('编号 #1024');
    expect(wrapper.find('.pl-toast--loading').exists()).toBe(false);
    expect(wrapper.find('.pl-toast--success').exists()).toBe(true);
    expect(wrapper.find('.pl-toast__title').text()).toBe('提交成功');
    expect(wrapper.find('.pl-toast__description').text()).toBe('编号 #1024');

    toast.clear();
    await nextTick();

    let rejectFn!: (err: Error) => void;
    const p2 = new Promise<void>((_, reject) => {
      rejectFn = reject;
    });
    const failPromise = toast.promise(p2, {
      loading: '连接中...',
      success: '已连接',
      error: (err: Error) => ({ title: '连接中断', description: err.message }),
    });
    await nextTick();

    rejectFn(new Error('网络超时'));
    await expect(failPromise).rejects.toThrow('网络超时');
    await nextTick();

    expect(wrapper.find('.pl-toast--destructive').exists()).toBe(true);
    expect(wrapper.find('.pl-toast__title').text()).toBe('连接中断');
    expect(wrapper.find('.pl-toast__description').text()).toBe('网络超时');

    wrapper.unmount();
  });

  it('moves focus to next toast or restores prior focus when manually dismissing a focused toast', async () => {
    const triggerBtn = document.createElement('button');
    triggerBtn.textContent = '外部触发按钮';
    document.body.appendChild(triggerBtn);

    const wrapper = mount(PlToaster, {
      attachTo: document.body,
      props: { duration: 0 },
    });
    await nextTick();

    toast.info('第一条');
    toast.info('第二条');
    await nextTick();

    const closeBtns = wrapper.findAll<HTMLButtonElement>('.pl-toast__close');
    expect(closeBtns).toHaveLength(2);

    // 模拟焦点从外部按钮移入通知区域
    triggerBtn.focus();
    const viewport = wrapper.find('.pl-toaster');
    await viewport.trigger('focusin', { relatedTarget: triggerBtn });
    closeBtns[0].element.focus();

    // 手动关闭第一条 -> 焦点应自动移到剩余的第二条
    await closeBtns[0].trigger('click');
    await nextTick();
    await nextTick();
    expect(document.activeElement).toBe(closeBtns[1].element);

    // 手动关闭最后一条 -> 焦点应归还给外部 priorFocusEl
    await closeBtns[1].trigger('click');
    await nextTick();
    await nextTick();
    expect(document.activeElement).toBe(triggerBtn);

    wrapper.unmount();
  });

  it('suppresses viewport while an aria-modal dialog is open when suppressDuringModal is enabled', async () => {
    const modal = document.createElement('div');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    document.body.appendChild(modal);

    const open = ref(true);
    const wrapper = mount({
      components: { PlToaster, PlToast },
      setup: () => ({ open }),
      template: `
        <PlToaster :suppress-during-modal="true" :duration="0">
          <PlToast v-model="open" title="后台通知" />
        </PlToaster>
      `,
    }, { attachTo: document.body });
    await nextTick();

    expect(wrapper.find('.pl-toaster').attributes('data-open')).toBeUndefined();

    // 移除模态对话框后，MutationObserver 触发并恢复展示
    modal.remove();
    await nextTick();
    await Promise.resolve();
    await nextTick();
    expect(wrapper.find('.pl-toaster').attributes('data-open')).toBe('true');

    wrapper.unmount();
  });
});
