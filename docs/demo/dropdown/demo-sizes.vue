<script setup lang="ts">
import { PlButton, PlDropdown, type DropdownOption, type DropdownSize } from 'peili-ui';

const sizes: { label: string; value: DropdownSize }[] = [
  { label: '超小 xs', value: 'xs' },
  { label: '较小 small', value: 'small' },
  { label: '默认 default', value: 'default' },
  { label: '较大 large', value: 'large' },
];

const options: DropdownOption[] = [
  { label: '编辑条目', value: 'edit', icon: 'edit', shortcut: '⌘E' },
  { label: '复制链接', value: 'copy', icon: 'copy', shortcut: '⌘C' },
  { label: '移除项目', value: 'delete', icon: 'trash', variant: 'destructive', divided: true },
];
</script>

<template>
  <div class="demo-row">
    <PlDropdown
      v-for="item in sizes"
      :key="item.value"
      :options="options"
      :size="item.value"
    >
      <PlButton variant="secondary" :size="item.value">
        {{ item.label }}
      </PlButton>
    </PlDropdown>
    <PlDropdown :options="options" match-trigger-width>
      <PlButton variant="outline" style="min-width: 220px;">
        与触发器等宽（matchTriggerWidth）
      </PlButton>
    </PlDropdown>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
