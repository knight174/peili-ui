<script setup lang="ts">
import { PlButton, PlButtonGroup, PlPopover, PlPopoverGroup } from 'peili-ui';
</script>

<template>
  <PlPopoverGroup
    variant="default"
    size="small"
    placement="bottom-start"
    :width="240"
    :close-on-click-outside="false"
    show-close
    exclusive
  >
    <PlButtonGroup variant="outline" aria-label="列表视图配置">
      <PlPopover title="筛选条件" content="按状态、负责人或创建时间组合筛选。" as-child>
        <PlButton>筛选</PlButton>
      </PlPopover>
      <PlPopover title="排序规则" content="支持按更新时间、优先级升序或降序排列。" as-child>
        <PlButton>排序</PlButton>
      </PlPopover>
      <PlPopover
        title="重置视图"
        content="将恢复默认筛选与列显示配置。"
        variant="warning"
        as-child
      >
        <PlButton>重置</PlButton>
      </PlPopover>
    </PlButtonGroup>
  </PlPopoverGroup>
</template>
