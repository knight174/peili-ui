<script setup lang="ts">
import { PlTag, PlTagGroup } from 'peili-ui';
</script>

<template>
  <PlTagGroup aria-label="基础标签示例">
    <PlTag>默认标签</PlTag>
    <PlTag variant="primary">
      主要标签
    </PlTag>
    <PlTag variant="success" icon="success">
      已发布
    </PlTag>
    <PlTag variant="warning" round>
      测试中
    </PlTag>
    <PlTag variant="info" :max-width="110">
      超长标签内容会自动省略
    </PlTag>
  </PlTagGroup>
</template>
