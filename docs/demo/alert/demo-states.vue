<script setup lang="ts">
import { PlAlert } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      variant="info"
      loading
      closable
      title="正在同步环境配置..."
      description="加载态会展示旋转指示器、设置 aria-busy=&quot;true&quot; 并阻止关闭与操作点击。"
      :action="{ label: '取消' }"
    />

    <PlAlert
      variant="secondary"
      disabled
      closable
      title="当前提示已禁用交互"
      description="设置 disabled 后会自动标注 aria-disabled=&quot;true&quot; 并拦截操作按钮与关闭按钮。"
      :action="{ label: '重试' }"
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
