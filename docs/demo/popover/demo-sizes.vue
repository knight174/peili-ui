<script setup lang="ts">
import { PlButton, PlPopover } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlPopover size="xs" title="超小尺寸" content="适合紧凑工具栏与行内标签说明。" :width="200">
      <PlButton variant="secondary" size="xs">
        XS
      </PlButton>
    </PlPopover>

    <PlPopover size="small" title="小尺寸" content="紧凑卡片间距，适合表格操作区。" :width="220">
      <PlButton variant="secondary" size="small">
        Small
      </PlButton>
    </PlPopover>

    <PlPopover size="default" title="默认尺寸" content="平衡的内边距与字号，适配多数业务场景。">
      <PlButton variant="secondary">
        Default
      </PlButton>
    </PlPopover>

    <PlPopover size="large" title="大尺寸" content="更宽敞的留白与更大字号，适合详情预览或设置表单。" :width="280">
      <PlButton variant="secondary" size="large">
        Large
      </PlButton>
    </PlPopover>

    <PlPopover
      title="无箭头卡片"
      content="设置 show-arrow='false' 可隐藏指示箭头，呈现出干净的浮层卡片。"
      :show-arrow="false"
    >
      <PlButton variant="outline">
        无箭头
      </PlButton>
    </PlPopover>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
