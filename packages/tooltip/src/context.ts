import type { ComputedRef, InjectionKey, Ref } from 'vue';
import type {
  TooltipPlacement,
  TooltipSize,
  TooltipTrigger,
  TooltipVariant,
} from './props';

export interface TooltipGroupContext {
  variant: ComputedRef<TooltipVariant | undefined>;
  size: ComputedRef<TooltipSize | undefined>;
  placement: ComputedRef<TooltipPlacement | undefined>;
  trigger: ComputedRef<TooltipTrigger | TooltipTrigger[] | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  openDelay: ComputedRef<number | undefined>;
  closeDelay: ComputedRef<number | undefined>;
  showArrow: ComputedRef<boolean | undefined>;
  interactive: ComputedRef<boolean | undefined>;
  maxWidth: ComputedRef<number | string | undefined>;
  isSkipDelayActive: Ref<boolean>;
  registerOpen: (id: string, closeSelf: () => void) => void;
  registerClose: (id: string) => void;
  unregister: (id: string) => void;
}

export const TOOLTIP_GROUP_CONTEXT_KEY: InjectionKey<TooltipGroupContext> = Symbol(
  'pl-tooltip-group',
);

let tooltipUidCounter = 0;

export function nextTooltipId(): string {
  tooltipUidCounter += 1;
  return `pl-tooltip-${tooltipUidCounter}`;
}
