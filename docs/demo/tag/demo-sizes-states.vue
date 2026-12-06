<script setup lang="ts">
import { PlTag, PlTagGroup } from 'peili-ui';
</script>

<template>
  <div class="tag-sizes-stack">
    <PlTagGroup variant="primary" aria-label="标签尺寸示例">
      <PlTag size="xs">
        XS
      </PlTag>
      <PlTag size="small">
        Small
      </PlTag>
      <PlTag size="default">
        Default
      </PlTag>
      <PlTag size="large">
        Large
      </PlTag>
    </PlTagGroup>
    <PlTagGroup variant="info" round aria-label="胶囊圆角与无边框示例">
      <PlTag size="small">
        胶囊圆角
      </PlTag>
      <PlTag size="default" :bordered="false">
        无边框柔和底
      </PlTag>
      <PlTag size="default" loading>
        同步中
      </PlTag>
      <PlTag size="default" disabled>
        已禁用
      </PlTag>
    </PlTagGroup>
  </div>
</template>

<style scoped>
.tag-sizes-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
