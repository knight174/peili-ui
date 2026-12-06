<script setup lang="ts">
import { PlButton, PlDropdown, type DropdownOption, type DropdownVariant } from 'peili-ui';

const variants: { label: string; value: DropdownVariant }[] = [
  { label: '默认（default）', value: 'default' },
  { label: '次要（secondary）', value: 'secondary' },
  { label: '深色反色（inverted）', value: 'inverted' },
  { label: '描边（outline）', value: 'outline' },
];

const options: DropdownOption[] = [
  { label: '刷新数据', value: 'refresh', icon: 'refresh' },
  { label: '偏好设置', value: 'settings', icon: 'settings' },
  { label: '删除记录', value: 'delete', icon: 'trash', variant: 'destructive', divided: true },
];
</script>

<template>
  <div class="demo-row">
    <PlDropdown
      v-for="item in variants"
      :key="item.value"
      :options="options"
      :variant="item.value"
    >
      <PlButton variant="outline">
        {{ item.label }}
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
