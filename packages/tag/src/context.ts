import type { ComputedRef, InjectionKey } from 'vue';
import type { TagAppearance, TagSize, TagValue, TagVariant } from './props';

export interface TagGroupContext {
  variant: ComputedRef<TagVariant | undefined>;
  appearance: ComputedRef<TagAppearance | undefined>;
  size: ComputedRef<TagSize | undefined>;
  round: ComputedRef<boolean | undefined>;
  bordered: ComputedRef<boolean | undefined>;
  closable: ComputedRef<boolean | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  selectable: ComputedRef<boolean>;
  isValueSelected: (value: TagValue) => boolean;
  toggleValue: (value: TagValue) => void;
}

export const TAG_GROUP_CONTEXT_KEY: InjectionKey<TagGroupContext> = Symbol('pl-tag-group');
