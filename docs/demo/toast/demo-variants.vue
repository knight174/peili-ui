<script setup lang="ts">
import { PlButton, PlToast, PlToaster, useToast } from 'peili-ui';
import type { ToastVariant } from 'peili-ui';

const { toast } = useToast('demo-variants');

const items: { variant: ToastVariant; label: string; title: string; desc: string }[] = [
  { variant: 'default', label: 'Default', title: '默认通知', desc: '默认背景与描边，用于常规操作结果反馈。' },
  { variant: 'secondary', label: 'Secondary', title: '次要样式', desc: '柔和浅底样式，用于低干扰辅助提醒。' },
  { variant: 'inverted', label: 'Inverted', title: '深色反色', desc: '高对比深色反色样式，在明暗主题下均自动反转。' },
  { variant: 'primary', label: 'Primary', title: '新消息提醒', desc: '品牌主色描边与图标强调。' },
  { variant: 'destructive', label: 'Destructive', title: '保存失败', desc: '网络连接超时，请检查后重试。' },
  { variant: 'success', label: 'Success', title: '发布成功', desc: '版本 v2.4.0 已部署至生产环境。' },
  { variant: 'warning', label: 'Warning', title: '配额即将用尽', desc: '当前存储空间使用率已达 90%。' },
  { variant: 'info', label: 'Info', title: '同步完成', desc: '已从远端拉取最新配置数据。' },
];

function trigger(item: (typeof items)[number]) {
  toast({
    variant: item.variant,
    title: item.title,
    description: item.desc,
  });
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton
        v-for="item in items"
        :key="item.variant"
        size="small"
        variant="outline"
        @click="trigger(item)"
      >
        {{ item.label }}
      </PlButton>
    </div>

    <div class="demo-preview">
      <PlToast
        v-for="item in items"
        :key="item.variant"
        inline
        block
        :variant="item.variant"
        :title="item.title"
        :description="item.desc"
        :closable="false"
      />
    </div>
  </div>

  <PlToaster toaster-id="demo-variants" />
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.demo-preview {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 10px;
}
</style>
