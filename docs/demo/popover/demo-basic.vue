<script setup lang="ts">
import { PlButton, PlPopover } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlPopover
      title="标题"
      content="点击触发的气泡卡片，适合展示比 Tooltip 更丰富的说明。"
      trigger="click"
      placement="bottom-start"
    >
      <PlButton>
        Click 打开
      </PlButton>
    </PlPopover>

    <PlPopover
      title="悬停预览"
      content="通过 trigger='hover' 在鼠标移入时展开。"
      trigger="hover"
      placement="top"
    >
      <PlButton variant="secondary">
        Hover 打开
      </PlButton>
    </PlPopover>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
