import type { ComputedRef, InjectionKey } from 'vue';
import type {
  CollapseHeadingTag,
  CollapseIconPosition,
  CollapseKey,
  CollapseSize,
  CollapseVariant,
} from './props';

export interface CollapseItemRecord {
  name: CollapseKey;
  isDisabled: () => boolean;
}

export interface CollapseContext {
  groupName: string;
  activeKeys: ComputedRef<CollapseKey[]>;
  accordion: ComputedRef<boolean>;
  collapsible: ComputedRef<boolean>;
  variant: ComputedRef<CollapseVariant>;
  size: ComputedRef<CollapseSize>;
  iconPosition: ComputedRef<CollapseIconPosition>;
  disabled: ComputedRef<boolean>;
  searchable: ComputedRef<boolean>;
  headingAs: ComputedRef<CollapseHeadingTag | undefined>;
  registerItem: (record: CollapseItemRecord) => void;
  unregisterItem: (name: CollapseKey) => void;
  toggleItem: (name: CollapseKey, forceOpen?: boolean) => Promise<boolean>;
  syncNativeToggle: (name: CollapseKey, isOpen: boolean) => void;
}

export const COLLAPSE_CONTEXT_KEY: InjectionKey<CollapseContext> = Symbol('PL_COLLAPSE_CONTEXT');

let collapseUidCounter = 0;

/** Module-level id so multiple Collapse instances never share the same accordion group name. */
export function nextCollapseGroupName(): string {
  collapseUidCounter += 1;
  return `pl-collapse-group-${collapseUidCounter}`;
}
