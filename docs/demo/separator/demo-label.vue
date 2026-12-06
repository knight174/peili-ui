<script setup lang="ts">
import { PlIcon, PlSeparator } from 'peili-ui';
</script>

<template>
  <div class="sep-label-stack">
    <PlSeparator label="居中标题" />
    <PlSeparator label="靠左对齐" label-placement="start" />
    <PlSeparator label="靠右对齐" label-placement="end" />
    <PlSeparator variant="primary">
      <span class="sep-custom-label">
        <PlIcon name="star" size="xs" />
        自定义插槽内容
      </span>
    </PlSeparator>
  </div>
</template>

<style scoped>
.sep-label-stack {
  display: flex;
  flex-direction: column;
}

.sep-custom-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
