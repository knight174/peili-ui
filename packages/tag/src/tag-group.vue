<script setup lang="ts">
import { computed, provide } from 'vue';
import {
  defaultTagGroupProps,
  type TagGroupEmits,
  type TagGroupModelValue,
  type TagGroupProps,
  type TagGroupSlots,
  type TagValue,
} from './props';
import { TAG_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlTagGroup',
});

const props = withDefaults(defineProps<TagGroupProps>(), defaultTagGroupProps());
const emit = defineEmits<TagGroupEmits>();
defineSlots<TagGroupSlots>();

function isValueSelected(val: TagValue): boolean {
  if (props.multiple) {
    return Array.isArray(props.modelValue) ? props.modelValue.includes(val) : false;
  }
  return props.modelValue === val;
}

function toggleValue(val: TagValue) {
  if (props.disabled) {
    return;
  }
  let next: TagGroupModelValue;
  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : [];
    const idx = current.indexOf(val);
    if (idx >= 0) {
      current.splice(idx, 1);
    } else {
      current.push(val);
    }
    next = current;
  } else {
    next = props.modelValue === val ? undefined : val;
  }
  emit('update:modelValue', next);
  emit('change', next);
}

provide(TAG_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  appearance: computed(() => props.appearance),
  size: computed(() => props.size),
  round: computed(() => props.round),
  bordered: computed(() => props.bordered),
  closable: computed(() => props.closable),
  disabled: computed(() => props.disabled),
  selectable: computed(() => props.selectable),
  isValueSelected,
  toggleValue,
});

const groupClasses = computed(() => [
  'pl-tag-group',
  {
    'pl-tag-group--nowrap': !props.wrap,
  },
]);
</script>

<template>
  <div :class="groupClasses" role="group" :aria-label="ariaLabel">
    <slot />
  </div>
</template>
