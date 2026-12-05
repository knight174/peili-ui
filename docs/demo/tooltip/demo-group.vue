<script setup lang="ts">
import { PlButton, PlButtonGroup, PlTooltip, PlTooltipGroup } from 'peili-ui';
</script>

<template>
  <PlTooltipGroup
    variant="default"
    size="small"
    placement="top"
    :open-delay="350"
    :skip-delay-duration="300"
  >
    <PlButtonGroup variant="outline" aria-label="文档快捷操作">
      <PlTooltip content="撤销上一步操作" as-child>
        <PlButton>撤销</PlButton>
      </PlTooltip>
      <PlTooltip content="恢复已撤销操作" as-child>
        <PlButton>重做</PlButton>
      </PlTooltip>
      <PlTooltip content="导出为 PDF 文档" as-child>
        <PlButton>导出</PlButton>
      </PlTooltip>
      <PlTooltip content="删除后无法恢复" variant="destructive" as-child>
        <PlButton variant="destructive">
          删除
        </PlButton>
      </PlTooltip>
    </PlButtonGroup>
  </PlTooltipGroup>
</template>
