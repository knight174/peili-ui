import type { ComputedRef, InjectionKey, Ref, VNode } from 'vue';
import type { TabKey } from './props';

export interface TabPaneRegistration {
  uid: number;
  name: TabKey;
  label: string;
  disabled: boolean | undefined;
  closable: boolean | undefined;
  closeLabel: string | undefined;
  loading: boolean;
  tabId: string;
  panelId: string;
  getPanelEl: () => HTMLElement | null;
  renderLabel?: () => VNode[];
  renderPrefix?: () => VNode[];
  renderSuffix?: () => VNode[];
}

export interface TabsContext {
  idPrefix: string;
  activeName: ComputedRef<TabKey | undefined>;
  disabled: ComputedRef<boolean>;
  loading: ComputedRef<boolean>;
  closable: ComputedRef<boolean>;
  searchable: ComputedRef<boolean>;
  destroyInactive: ComputedRef<boolean>;
  registerPane: (pane: TabPaneRegistration) => void;
  updatePane: (uid: number, pane: TabPaneRegistration) => void;
  unregisterPane: (uid: number) => void;
  selectPane: (name: TabKey, force?: boolean) => Promise<boolean>;
  panesVersion: Ref<number>;
}

export const TABS_CONTEXT_KEY: InjectionKey<TabsContext> = Symbol('PL_TABS_CONTEXT');

let tabsUidCounter = 0;

/** Module-level id generator so multiple Tabs instances get unique id prefixes. */
export function nextTabsIdPrefix(): string {
  tabsUidCounter += 1;
  return `pl-tabs-${tabsUidCounter}`;
}
