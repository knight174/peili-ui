<script setup lang="ts">
import { computed, h, provide, useSlots } from 'vue';
import {
  defaultAvatarGroupProps,
  type AvatarGroupProps,
  type AvatarGroupSlots,
} from './props';
import { AVATAR_GROUP_CONTEXT_KEY } from './context';
import { flattenAvatarVNodes } from './slot';
import PlAvatar from './avatar.vue';

defineOptions({
  name: 'PlAvatarGroup',
});

const props = withDefaults(defineProps<AvatarGroupProps>(), defaultAvatarGroupProps());
defineSlots<AvatarGroupSlots>();
const slots = useSlots();

provide(AVATAR_GROUP_CONTEXT_KEY, {
  size: computed(() => props.size),
  shape: computed(() => props.shape),
  variant: computed(() => props.variant),
  bordered: computed(() => props.bordered),
  disabled: computed(() => props.disabled),
});

const groupClasses = computed(() => [
  'pl-avatar-group',
  {
    'pl-avatar-group--overlap': props.overlap,
  },
]);

function renderItems() {
  const allChildren = flattenAvatarVNodes(slots.default?.() ?? []);
  const hasLimit = typeof props.max === 'number' && props.max >= 0;
  if (!hasLimit || allChildren.length <= (props.max as number)) {
    return allChildren;
  }

  const limit = props.max as number;
  const visibleChildren = allChildren.slice(0, limit);
  const overflowCount = allChildren.length - limit;

  const overflowNode = slots.overflow
    ? slots.overflow({ count: overflowCount })
    : h(
        PlAvatar,
        {
          class: 'pl-avatar-group__overflow',
          variant: props.variant ?? 'secondary',
          size: props.size,
          shape: props.shape,
          bordered: props.bordered,
          alt: `另有 ${overflowCount} 位成员`,
        },
        {
          default: () => `+${overflowCount}`,
        },
      );

  return [...visibleChildren, overflowNode];
}
</script>

<template>
  <div :class="groupClasses" role="group" :aria-label="ariaLabel">
    <component :is="renderItems" />
  </div>
</template>
