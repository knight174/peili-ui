<script setup lang="ts">
import { PlButton, PlTooltip } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlTooltip placement="top">
      <PlButton variant="outline">
        多行内容
      </PlButton>
      <template #content>
        <div>快捷键：⌘ + K</div>
        <div>快速打开全局命令面板</div>
      </template>
    </PlTooltip>

    <PlTooltip content="延迟 400ms 后显示" :open-delay="400">
      <PlButton variant="outline">
        延迟打开（400ms）
      </PlButton>
    </PlTooltip>

    <PlTooltip content="不会显示" disabled>
      <PlButton variant="outline">
        禁用提示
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
