<script setup lang="ts">
import { PlButton, PlTooltip } from 'peili-ui';
import type { TooltipVariant } from 'peili-ui';

const items: { variant: TooltipVariant; label: string; tip: string }[] = [
  { variant: 'default', label: 'Default', tip: '高对比反色提示（默认）' },
  { variant: 'outline', label: 'Outline', tip: '描边浮层表面提示' },
  { variant: 'primary', label: 'Primary', tip: '品牌强调提示' },
  { variant: 'destructive', label: 'Destructive', tip: '危险或错误警告提示' },
  { variant: 'success', label: 'Success', tip: '操作成功状态提示' },
  { variant: 'warning', label: 'Warning', tip: '注意事项提示' },
  { variant: 'info', label: 'Info', tip: '补充说明提示' },
];
</script>

<template>
  <div class="demo-row">
    <PlTooltip
      v-for="item in items"
      :key="item.variant"
      :variant="item.variant"
      :content="item.tip"
    >
      <PlButton variant="outline">
        {{ item.label }}
      </PlButton>
    </PlTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
