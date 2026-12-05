<script setup lang="ts">
import { PlButton, PlPopover } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlPopover
      title="点击触发"
      content="点击按钮展开或收起，点击外部区域或按 Escape 键可快速关闭。"
      trigger="click"
      placement="bottom-start"
    >
      <PlButton>Click 打开</PlButton>
    </PlPopover>

    <PlPopover
      title="悬停预览"
      content="鼠标移入按钮展开，移入卡片内容区时保持展开不中断浏览。"
      trigger="hover"
      placement="top"
    >
      <PlButton variant="secondary">
        Hover 打开
      </PlButton>
    </PlPopover>

    <PlPopover
      title="聚焦提示"
      content="通过 Tab 键或点击聚焦触发器时展开，焦点移出卡片与触发器后自动收起。"
      trigger="focus"
      placement="top"
    >
      <PlButton variant="outline">
        Focus 打开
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
