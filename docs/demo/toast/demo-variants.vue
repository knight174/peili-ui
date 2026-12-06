<script setup lang="ts">
import { PlButton, PlToast, PlToaster, useToast } from 'peili-ui';
import type { ToastVariant } from 'peili-ui';

const { toast } = useToast('demo-variants');

const items: { variant: ToastVariant; label: string; title: string; desc: string }[] = [
  { variant: 'default', label: '默认', title: '默认通知', desc: '用于常规操作结果反馈。' },
  { variant: 'secondary', label: '次要', title: '次要提醒', desc: '柔和浅底样式，用于低干扰提示。' },
  { variant: 'primary', label: '主要', title: '新消息提醒', desc: '您有一条新的协作评论待查看。' },
  { variant: 'success', label: '成功', title: '发布成功', desc: '版本 v2.4.0 已部署至生产环境。' },
  { variant: 'warning', label: '警告', title: '配额即将用尽', desc: '当前存储空间使用率已达 90%。' },
  { variant: 'destructive', label: '危险', title: '保存失败', desc: '网络连接超时，请检查后重试。' },
  { variant: 'info', label: '信息', title: '同步完成', desc: '已从远端拉取最新配置数据。' },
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
