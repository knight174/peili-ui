import { computed, reactive, type ComputedRef } from 'vue';
import { nextToastId } from './context';
import type {
  ToastApi,
  ToastCloseReason,
  ToastHandle,
  ToastOptions,
  ToastPromiseMessages,
  ToastRecord,
} from './props';

interface AutoHostEntry {
  unmount: () => void;
}

type AutoHostFactory = (toasterId: string) => AutoHostEntry | null;

const state = reactive<{ items: ToastRecord[] }>({
  items: [],
});

const mountedToasters = new Map<string, Set<symbol>>();
const autoHosts = new Map<string, AutoHostEntry>();
const toasterMaxMap = new Map<string, number>();

let autoHostFactory: AutoHostFactory | null = null;
let mountingAutoHostId: string | null = null;

/** 注册默认宿主自动挂载工厂（由包入口注入，避免循环依赖） */
export function registerAutoHostFactory(factory: AutoHostFactory): void {
  autoHostFactory = factory;
}

/** 销毁指定作用域的自动挂载宿主 */
function destroyAutoHost(toasterId: string): void {
  const entry = autoHosts.get(toasterId);
  if (!entry) {
    return;
  }
  autoHosts.delete(toasterId);
  entry.unmount();
}

/** 由 PlToaster 在挂载时注册自己 */
export function registerToasterHost(
  toasterId: string,
  token: symbol,
  max: number,
): void {
  const isAutoHost = mountingAutoHostId === toasterId;
  if (!isAutoHost) {
    // 用户显式挂载了 PlToaster，移除同作用域的自动宿主避免重复渲染
    destroyAutoHost(toasterId);
  }
  let set = mountedToasters.get(toasterId);
  if (!set) {
    set = new Set();
    mountedToasters.set(toasterId, set);
  }
  set.add(token);
  toasterMaxMap.set(toasterId, max);
}

/** 更新已挂载 PlToaster 的最大条数配置 */
export function updateToasterMax(toasterId: string, max: number): void {
  toasterMaxMap.set(toasterId, max);
}

/** 由 PlToaster 在卸载时注销自己 */
export function unregisterToasterHost(toasterId: string, token: symbol): void {
  const set = mountedToasters.get(toasterId);
  if (!set) {
    return;
  }
  set.delete(token);
  if (set.size === 0) {
    mountedToasters.delete(toasterId);
    toasterMaxMap.delete(toasterId);
  }
}

function hasMountedHost(toasterId: string): boolean {
  const set = mountedToasters.get(toasterId);
  return Boolean(set && set.size > 0);
}

function ensureHostMounted(toasterId: string): void {
  if (hasMountedHost(toasterId) || autoHosts.has(toasterId)) {
    return;
  }
  if (!autoHostFactory || typeof document === 'undefined') {
    return;
  }
  mountingAutoHostId = toasterId;
  try {
    const entry = autoHostFactory(toasterId);
    if (entry) {
      autoHosts.set(toasterId, entry);
    }
  } finally {
    mountingAutoHostId = null;
  }
}

function normalizeOptions(
  input: string | ToastOptions,
  defaults: Partial<ToastOptions> = {},
): ToastOptions {
  if (typeof input === 'string') {
    return { ...defaults, title: input };
  }
  return { ...defaults, ...input };
}

/** 从响应式列表中彻底移除记录（通常在退出动画结束后由 PlToaster 调用） */
export function removeToastRecord(id: string): void {
  const index = state.items.findIndex(item => item.id === id);
  if (index !== -1) {
    state.items.splice(index, 1);
  }
}

/** 获取指定作用域下的命令式通知列表 */
export function getToastsForToaster(toasterId: string): ToastRecord[] {
  return state.items.filter(item => item.toasterId === toasterId);
}

function enforceMaxLimit(toasterId: string): void {
  const max = toasterMaxMap.get(toasterId) ?? 5;
  if (max <= 0) {
    return;
  }
  const active = state.items.filter(item => item.toasterId === toasterId && item.open);
  let overflow = active.length - max;
  if (overflow <= 0) {
    return;
  }
  // 优先关闭最早的非加载中通知，避免打断正在进行的异步任务提示
  const nonLoading = active.filter(item => !item.loading);
  const candidates = [...nonLoading, ...active.filter(item => item.loading)];
  for (let i = 0; i < candidates.length && overflow > 0; i += 1) {
    const target = candidates[i];
    target.open = false;
    target.onClose?.('programmatic');
    overflow -= 1;
  }
}

function updateToast(id: string, patch: Partial<ToastOptions>): void {
  const record = state.items.find(item => item.id === id);
  if (!record) {
    return;
  }
  Object.assign(record, patch);
  record.open = true;
}

function dismissToast(id?: string, reason: ToastCloseReason = 'programmatic'): void {
  if (id !== undefined) {
    const record = state.items.find(item => item.id === id);
    if (!record) {
      return;
    }
    const wasOpen = record.open;
    record.open = false;
    if (wasOpen) {
      record.onClose?.(reason);
    }
    if (!hasMountedHost(record.toasterId)) {
      removeToastRecord(id);
    }
    return;
  }

  const snapshotIds = state.items.map(item => item.id);
  snapshotIds.forEach((itemId) => {
    const record = state.items.find(item => item.id === itemId);
    if (!record) {
      return;
    }
    const wasOpen = record.open;
    record.open = false;
    if (wasOpen) {
      record.onClose?.(reason);
    }
    if (!hasMountedHost(record.toasterId)) {
      removeToastRecord(record.id);
    }
  });
}

function clearToasts(toasterId?: string): void {
  if (toasterId !== undefined) {
    for (let i = state.items.length - 1; i >= 0; i -= 1) {
      if (state.items[i].toasterId === toasterId) {
        state.items.splice(i, 1);
      }
    }
    return;
  }
  state.items.splice(0, state.items.length);
}

/** 清理全部自动挂载宿主（主要用于测试环境重置） */
export function resetToastStore(): void {
  state.items.splice(0, state.items.length);
  Array.from(autoHosts.keys()).forEach(id => destroyAutoHost(id));
}

function createToast(input: string | ToastOptions): ToastHandle {
  const options = normalizeOptions(input);
  const toasterId = options.toasterId ?? 'default';

  ensureHostMounted(toasterId);

  const existing = options.id
    ? state.items.find(item => item.id === options.id)
    : undefined;

  if (existing) {
    Object.assign(existing, options, {
      toasterId,
      open: true,
    });
    return {
      id: existing.id,
      dismiss: (reason: ToastCloseReason = 'programmatic') => dismissToast(existing.id, reason),
      update: (patch: Partial<ToastOptions>) => updateToast(existing.id, patch),
    };
  }

  const id = options.id ?? nextToastId();
  const record: ToastRecord = {
    ...options,
    id,
    toasterId,
    createdAt: Date.now(),
    open: true,
  };

  state.items.push(record);
  enforceMaxLimit(toasterId);

  return {
    id,
    dismiss: (reason: ToastCloseReason = 'programmatic') => dismissToast(id, reason),
    update: (patch: Partial<ToastOptions>) => updateToast(id, patch),
  };
}

function createVariantToast(
  variant: ToastOptions['variant'],
  extra: Partial<ToastOptions> = {},
) {
  return (input: string | ToastOptions): ToastHandle => (
    createToast(normalizeOptions(input, { variant, ...extra }))
  );
}

async function promiseToast<T = unknown, E = unknown>(
  promiseOrFn: Promise<T> | (() => Promise<T>),
  messages: ToastPromiseMessages<T, E>,
): Promise<T> {
  const loadingOptions = normalizeOptions(messages.loading, {
    loading: true,
    persistent: true,
    toasterId: messages.toasterId,
  });
  const handle = createToast(loadingOptions);

  try {
    const targetPromise = typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn;
    const data = await targetPromise;
    const resolvedInput = typeof messages.success === 'function'
      ? messages.success(data)
      : messages.success;
    const successOptions = normalizeOptions(resolvedInput, {
      variant: 'success',
      loading: false,
      persistent: false,
    });
    handle.update(successOptions);
    return data;
  } catch (err) {
    const rejectedInput = typeof messages.error === 'function'
      ? messages.error(err as E)
      : messages.error;
    const errorOptions = normalizeOptions(rejectedInput, {
      variant: 'destructive',
      loading: false,
      persistent: false,
    });
    handle.update(errorOptions);
    throw err;
  }
}

export const toast: ToastApi = Object.assign(createToast, {
  info: createVariantToast('info'),
  success: createVariantToast('success'),
  warning: createVariantToast('warning'),
  destructive: createVariantToast('destructive'),
  error: createVariantToast('destructive'),
  primary: createVariantToast('primary'),
  loading: (input: string | ToastOptions): ToastHandle => (
    createToast(normalizeOptions(input, { loading: true, persistent: true }))
  ),
  promise: promiseToast,
  update: updateToast,
  dismiss: dismissToast,
  clear: clearToasts,
});

export interface UseToastReturn {
  toast: ToastApi;
  toasts: ComputedRef<ToastRecord[]>;
  dismiss: (id?: string, reason?: ToastCloseReason) => void;
  update: (id: string, patch: Partial<ToastOptions>) => void;
  clear: () => void;
}

/** 组合式调用轻提示控制器（支持绑定指定 toasterId） */
export function useToast(toasterId = 'default'): UseToastReturn {
  const toasts = computed(() => state.items.filter(item => item.toasterId === toasterId));

  const scopedCreate = (input: string | ToastOptions): ToastHandle => (
    createToast(normalizeOptions(input, { toasterId }))
  );

  const scopedApi: ToastApi = Object.assign(scopedCreate, {
    info: (input: string | ToastOptions) => createToast(normalizeOptions(input, { variant: 'info', toasterId })),
    success: (input: string | ToastOptions) => createToast(normalizeOptions(input, { variant: 'success', toasterId })),
    warning: (input: string | ToastOptions) => createToast(normalizeOptions(input, { variant: 'warning', toasterId })),
    destructive: (input: string | ToastOptions) => createToast(normalizeOptions(input, { variant: 'destructive', toasterId })),
    error: (input: string | ToastOptions) => createToast(normalizeOptions(input, { variant: 'destructive', toasterId })),
    primary: (input: string | ToastOptions) => createToast(normalizeOptions(input, { variant: 'primary', toasterId })),
    loading: (input: string | ToastOptions) => createToast(
      normalizeOptions(input, { loading: true, persistent: true, toasterId }),
    ),
    promise: <T = unknown, E = unknown>(
      promiseOrFn: Promise<T> | (() => Promise<T>),
      messages: ToastPromiseMessages<T, E>,
    ) => promiseToast(promiseOrFn, { ...messages, toasterId: messages.toasterId ?? toasterId }),
    update: updateToast,
    dismiss: (id?: string, reason: ToastCloseReason = 'programmatic') => {
      if (id !== undefined) {
        dismissToast(id, reason);
        return;
      }
      toasts.value.forEach(item => dismissToast(item.id, reason));
    },
    clear: () => clearToasts(toasterId),
  });

  return {
    toast: scopedApi,
    toasts,
    dismiss: scopedApi.dismiss,
    update: updateToast,
    clear: scopedApi.clear,
  };
}
