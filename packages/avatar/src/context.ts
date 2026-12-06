import type { ComputedRef, InjectionKey } from 'vue';
import type { AvatarShape, AvatarSize, AvatarVariant } from './props';

export interface AvatarGroupContext {
  size: ComputedRef<AvatarSize | undefined>;
  shape: ComputedRef<AvatarShape | undefined>;
  variant: ComputedRef<AvatarVariant | undefined>;
  bordered: ComputedRef<boolean | undefined>;
  disabled: ComputedRef<boolean | undefined>;
}

export const AVATAR_GROUP_CONTEXT_KEY: InjectionKey<AvatarGroupContext> = Symbol('pl-avatar-group');
