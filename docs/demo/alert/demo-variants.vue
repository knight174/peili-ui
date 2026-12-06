<script setup lang="ts">
import { PlAlert } from 'peili-ui';
import type { AlertVariant } from 'peili-ui';

const items: { variant: AlertVariant; title: string; description: string }[] = [
  { variant: 'default', title: 'Default', description: '默认卡片底色与描边，适合一般页面补充说明。' },
  { variant: 'secondary', title: 'Secondary', description: '柔和浅底样式，用于低视觉干扰的辅助提示。' },
  { variant: 'inverted', title: 'Inverted', description: '高对比深色反色样式，在明暗主题下均自动反转。' },
  { variant: 'primary', title: 'Primary', description: '品牌主色提示，用于引导关键配置或新功能上线。' },
  { variant: 'destructive', title: 'Destructive', description: '危险或错误提示，自动映射 role="alert"。' },
  { variant: 'success', title: 'Success', description: '成功状态提示，如校验通过或环境已就绪。' },
  { variant: 'warning', title: 'Warning', description: '警告状态提示，提醒配额预警或潜在风险。' },
  { variant: 'info', title: 'Info', description: '信息提示，展示规则说明或操作指引。' },
];
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      v-for="item in items"
      :key="item.variant"
      :variant="item.variant"
      :title="item.title"
      :description="item.description"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
