<script setup lang="ts">
import { PlButton, PlToast, PlToaster, useToast } from 'peili-ui';
import type { ToastSize } from 'peili-ui';

const { toast } = useToast('demo-sizes');

const sizes: { size: ToastSize; label: string }[] = [
  { size: 'xs', label: '超小（xs）' },
  { size: 'small', label: '小号（small）' },
  { size: 'default', label: '默认（default）' },
  { size: 'large', label: '大号（large）' },
];

function openSize(item: (typeof sizes)[number]) {
  toast.info({
    size: item.size,
    title: item.label,
    description: '宽度、内边距、图标与字号均由组件 token 控制。',
  });
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton
        v-for="item in sizes"
        :key="item.size"
        size="small"
        variant="outline"
        @click="openSize(item)"
      >
        弹出 {{ item.size }}
      </PlButton>
    </div>

    <PlToast
      v-for="item in sizes"
      :key="item.size"
      inline
      :size="item.size"
      variant="info"
      :title="item.label"
      description="宽度、内边距、图标与字号均由组件 token 控制。"
      :closable="false"
    />

    <PlToast
      inline
      block
      variant="primary"
      title="通栏布局（block）"
      description="在窄屏或嵌入式通知栏中自动占满父容器宽度。"
      :closable="false"
    />
  </div>

  <PlToaster toaster-id="demo-sizes" />
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
