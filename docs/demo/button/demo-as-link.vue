<script setup lang="ts">
import { PlButton } from 'peili-ui';
</script>

<template>
  <div class="btns">
    <PlButton href="#api">
      跳转至 API
    </PlButton>
    <PlButton
      variant="outline"
      href="https://github.com/Knight174/peili-ui"
      target="_blank"
    >
      打开 GitHub
    </PlButton>
    <PlButton as-child variant="secondary">
      <a href="#variants">asChild 渲染链接</a>
    </PlButton>
    <PlButton variant="link" href="#variants">
      查看变体说明
    </PlButton>
    <PlButton variant="secondary" href="#api" disabled>
      禁用链接按钮
    </PlButton>
  </div>
</template>

<style scoped>
.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
