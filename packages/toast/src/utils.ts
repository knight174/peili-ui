import type { ToastPriority } from './props';

type AriaNotifyDocument = Document & {
  ariaNotify?: (message: string, options?: { priority?: 'normal' | 'high' }) => void;
};

type PopoverElement = HTMLElement & {
  showPopover?: () => void;
  hidePopover?: () => void;
};

let cachedSupportsDisplayTransition: boolean | undefined;

/**
 * 探测浏览器是否真正支持离散 display 过渡（规避 Firefox 129+ 仅解析属性但无法延迟隐藏的已知问题）。
 */
export function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === 'undefined'
    || typeof document === 'undefined'
    || !window.CSS?.supports?.('transition-behavior', 'allow-discrete')
    || !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  // 有意使用 shorthand：不支持 allow-discrete 的浏览器会忽略整条声明，使 display: none 立即生效
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  // 强制回流以建立初始样式
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  window.getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedSupportsDisplayTransition = window.getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedSupportsDisplayTransition;
}

/** 探测浏览器是否支持原生的 Top Layer 退出过渡（overlay + discrete display） */
export function supportsTopLayerExit(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

/** 探测宿主环境是否支持原生 HTML Popover API */
export function supportsNativePopover(el?: HTMLElement | null): boolean {
  if (typeof HTMLElement === 'undefined') {
    return false;
  }
  const hasPrototypePopover = Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover');
  if (!hasPrototypePopover) {
    return false;
  }
  if (!el) {
    return true;
  }
  return typeof (el as PopoverElement).showPopover === 'function';
}

/** 等待元素上正在进行的 CSS 动画/过渡结束（带兜底超时，防止循环动画阻塞） */
export async function waitForAnimations(
  el: HTMLElement | undefined | null,
  subtree = false,
  timeoutMs = 600,
): Promise<void> {
  if (!el || typeof el.getAnimations !== 'function') {
    return;
  }
  const animations = el.getAnimations(subtree ? { subtree: true } : undefined).filter(
    anim => anim.playState !== 'finished' && anim.playState !== 'idle',
  );
  if (animations.length === 0) {
    return;
  }
  await Promise.race([
    Promise.allSettled(animations.map(a => a.finished)),
    new Promise<void>((resolve) => {
      setTimeout(resolve, timeoutMs);
    }),
  ]);
}

/** 打开 manual popover（优先使用原生 showPopover，缺失时通过 data-open 走固定定位降级） */
export function openPopoverElement(el: HTMLElement | undefined | null): void {
  if (!el) {
    return;
  }
  el.removeAttribute('data-closing');
  el.setAttribute('data-open', 'true');
  if (supportsNativePopover(el)) {
    try {
      if (!el.matches(':popover-open')) {
        (el as PopoverElement).showPopover?.();
      }
    } catch {
      // 忽略尚未挂载或已被移除时的异常
    }
  }
}

/** 关闭 manual popover；在不支持 Top Layer 退出过渡的浏览器中先播放 data-closing 退场动画 */
export async function closePopoverElement(
  el: HTMLElement | undefined | null,
  options: { animate?: boolean } = {},
): Promise<void> {
  if (!el) {
    return;
  }
  const { animate = true } = options;
  const nativeSupported = supportsNativePopover(el);

  if (animate && (!nativeSupported || !supportsTopLayerExit())) {
    el.setAttribute('data-closing', '');
    await waitForAnimations(el, true, 600);
    // 若在退场动画期间又被重新打开，则中止关闭
    if (!el.hasAttribute('data-closing')) {
      return;
    }
    el.removeAttribute('data-closing');
  }

  el.removeAttribute('data-open');
  if (nativeSupported) {
    try {
      if (el.matches(':popover-open')) {
        (el as PopoverElement).hidePopover?.();
      }
    } catch {
      // 忽略已关闭或未挂载时的异常
    }
  }
}

/** 仅用于堆叠在容器内的元素退出过渡（通过 data-closing 分离视觉退场与 DOM 移除） */
export async function animateElementExit(el: HTMLElement | undefined | null): Promise<void> {
  if (!el) {
    return;
  }
  el.setAttribute('data-closing', '');
  await waitForAnimations(el, false, 600);
}

/**
 * 屏幕阅读器通知播报：
 * 优先使用原生 document.ariaNotify()；不支持时回落到常驻的 ARIA live region。
 */
export function announceToastMessage(
  message: string,
  priority: ToastPriority,
  fallbackAnnounce?: (msg: string, prio: ToastPriority) => void,
): void {
  const trimmed = message.trim();
  if (!trimmed || typeof document === 'undefined') {
    return;
  }
  const doc = document as AriaNotifyDocument;
  if (typeof doc.ariaNotify === 'function') {
    try {
      doc.ariaNotify(trimmed, {
        priority: priority === 'assertive' ? 'high' : 'normal',
      });
      return;
    } catch {
      // 回落到 live region
    }
  }
  fallbackAnnounce?.(trimmed, priority);
}

/** 检查当前页面是否存在打开中的模态对话框 */
export function hasOpenModalDialog(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  try {
    if (document.querySelector('dialog:modal')) {
      return true;
    }
  } catch {
    // 部分旧引擎或测试环境不支持 :modal 伪类
  }
  return Boolean(document.querySelector('[role="dialog"][aria-modal="true"], [role="alertdialog"][aria-modal="true"]'));
}

/** 判断元素是否在测试或真实浏览器中处于可聚焦状态 */
export const TOAST_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function findFirstFocusable(container: HTMLElement | undefined | null): HTMLElement | null {
  if (!container) {
    return null;
  }
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(TOAST_FOCUSABLE_SELECTOR));
  return candidates.find(el => (
    !el.hasAttribute('disabled')
    && !el.hasAttribute('hidden')
    && el.getAttribute('aria-hidden') !== 'true'
  )) ?? null;
}

/** 格式化尺寸像素值 */
export function toCssSize(value: number | string | undefined): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  return typeof value === 'number' ? `${value}px` : value;
}

/** 测试辅助：重置探测缓存 */
export function resetToastFeatureCache(): void {
  cachedSupportsDisplayTransition = undefined;
}
