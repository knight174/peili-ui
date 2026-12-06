<script setup lang="ts">
import { PlSeparator } from 'peili-ui';
</script>

<template>
  <div class="sep-demo-box">
    <p class="sep-demo-text">
      基础配置决定组件库全局的圆角、间距与语义色彩。
    </p>
    <PlSeparator />
    <p class="sep-demo-text">
      下方展示水平垂直混排效果：
    </p>
    <div class="sep-demo-inline">
      <span>设计规范</span>
      <PlSeparator orientation="vertical" />
      <span>组件文档</span>
      <PlSeparator orientation="vertical" />
      <span>主题定制</span>
    </div>
  </div>
</template>

<style scoped>
.sep-demo-box {
  color: rgb(var(--pl-foreground));
  font-size: 14px;
}

.sep-demo-text {
  margin: 0;
  color: rgb(var(--pl-muted-foreground));
}

.sep-demo-inline {
  display: inline-flex;
  align-items: center;
  margin-block-start: 10px;
}
</style>
