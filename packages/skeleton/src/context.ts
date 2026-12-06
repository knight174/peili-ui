import type { ComputedRef, InjectionKey } from 'vue';
import type { SkeletonAnimation, SkeletonSize } from './props';

export interface SkeletonContext {
  animated: ComputedRef<boolean>;
  animation: ComputedRef<SkeletonAnimation>;
  size: ComputedRef<SkeletonSize>;
  round: ComputedRef<boolean>;
}

export const SKELETON_CONTEXT_KEY: InjectionKey<SkeletonContext> = Symbol('PlSkeletonContext');
