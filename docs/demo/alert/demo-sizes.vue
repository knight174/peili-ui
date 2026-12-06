<script setup lang="ts">
import { PlAlert } from 'peili-ui';
import type { AlertSize } from 'peili-ui';

const sizes: { size: AlertSize; label: string }[] = [
  { size: 'xs', label: '超小（xs）' },
  { size: 'small', label: '小号（small）' },
  { size: 'default', label: '默认（default）' },
  { size: 'large', label: '大号（large）' },
];
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      v-for="item in sizes"
      :key="item.size"
      variant="info"
      :size="item.size"
      :title="item.label"
      description="内边距、字号、图标与圆角由 --pl-alert-* 组件 token 统一控制。"
    />

    <PlAlert
      variant="secondary"
      :block="false"
      title="按内容自适应宽度（:block=&quot;false&quot;）"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
