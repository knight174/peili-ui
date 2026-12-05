<script setup lang="ts">
import { PlInput } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlInput variant="outline" placeholder="outline（默认描边）" />
    <PlInput variant="filled" placeholder="filled（填充背景）" />
    <PlInput variant="ghost" placeholder="ghost（极简无框，聚焦时显露边框）" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 320px;
}
</style>
