<script setup lang="ts">
import { PlButton, PlPopover, type PopoverVariant } from 'peili-ui';

const items: Array<{ variant: PopoverVariant; label: string; title: string; content: string }> = [
  { variant: 'default', label: 'Default', title: '默认卡片', content: '标准浮层表面与描边，适合通用详情与操作面板。' },
  { variant: 'secondary', label: 'Secondary', title: '次要表面', content: '低视觉权重柔和背景，适合轻量辅助说明。' },
  { variant: 'inverted', label: 'Inverted', title: '高对比引导', content: '反色高对比卡片，适合新功能引导与重点提示。' },
  { variant: 'primary', label: 'Primary', title: '主色强调', content: '突出主流程操作或推荐选项的语义卡片。' },
  { variant: 'destructive', label: 'Destructive', title: '危险警告', content: '用于删除、清空等不可逆操作的二次确认。' },
  { variant: 'success', label: 'Success', title: '成功反馈', content: '展示校验通过或任务完成后的补充详情。' },
  { variant: 'warning', label: 'Warning', title: '风险提示', content: '提醒用户关注配额、权限或潜在影响。' },
  { variant: 'info', label: 'Info', title: '信息说明', content: '提供文档链接、字段释义等参考信息。' },
];
</script>

<template>
  <div class="demo-row">
    <PlPopover
      v-for="item in items"
      :key="item.variant"
      :variant="item.variant"
      :title="item.title"
      :content="item.content"
      show-close
    >
      <PlButton variant="outline" size="small">
        {{ item.label }}
      </PlButton>
    </PlPopover>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
