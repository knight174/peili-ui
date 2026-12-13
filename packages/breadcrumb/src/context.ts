import type { ComputedRef, InjectionKey, VNode } from 'vue';
import type { BreadcrumbSize, BreadcrumbVariant } from './props';

export interface BreadcrumbContext {
  separator: ComputedRef<string>;
  variant: ComputedRef<BreadcrumbVariant>;
  size: ComputedRef<BreadcrumbSize>;
  disabled: ComputedRef<boolean>;
  maxItemWidth: ComputedRef<string | undefined>;
  hasCustomSeparatorSlot: ComputedRef<boolean>;
  renderSeparatorSlot?: () => VNode[];
}

export const BREADCRUMB_CONTEXT_KEY: InjectionKey<BreadcrumbContext> = Symbol(
  'PL_BREADCRUMB_CONTEXT',
);
