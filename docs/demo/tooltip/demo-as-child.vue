<script setup lang="ts">
import { PlButton, PlButtonGroup, PlTooltip } from 'peili-ui';
</script>

<template>
  <PlButtonGroup variant="outline" aria-label="文本格式工具栏">
    <PlTooltip content="加粗文字" as-child>
      <PlButton icon aria-label="加粗">
        <strong>B</strong>
      </PlButton>
    </PlTooltip>
    <PlTooltip content="斜体文字" as-child>
      <PlButton icon aria-label="斜体">
        <em>I</em>
      </PlButton>
    </PlTooltip>
    <PlTooltip content="添加下划线" as-child>
      <PlButton icon aria-label="下划线">
        <u>U</u>
      </PlButton>
    </PlTooltip>
  </PlButtonGroup>
</template>
