<script setup lang="ts">
import { PlSeparator } from 'peili-ui';
</script>

<template>
  <div class="sep-style-stack">
    <PlSeparator line-style="solid" label="实线 solid" />
    <PlSeparator line-style="dashed" variant="primary" label="虚线 dashed · primary" />
    <PlSeparator line-style="dotted" variant="warning" label="点线 dotted · warning" />
    <PlSeparator size="xs" variant="muted" label="XS 紧凑间距" />
    <PlSeparator size="large" variant="info" label="Large 加粗线条" />
    <PlSeparator inset decorative />
  </div>
</template>

<style scoped>
.sep-style-stack {
  display: flex;
  flex-direction: column;
}
</style>
