<script setup lang="ts">
import { PlIcon } from 'peili-ui';
</script>

<template>
  <div class="demo-transforms">
    <div class="item">
      <PlIcon name="refresh" size="xl" variant="primary" spin />
      <span>spin</span>
    </div>
    <div class="item">
      <PlIcon name="arrow-right" size="xl" :rotate="90" />
      <span>rotate 90°</span>
    </div>
    <div class="item">
      <PlIcon name="arrow-right" size="xl" :rotate="180" />
      <span>rotate 180°</span>
    </div>
    <div class="item">
      <PlIcon name="external-link" size="xl" flip="horizontal" />
      <span>flip horizontal</span>
    </div>
    <div class="item">
      <PlIcon name="external-link" size="xl" flip="vertical" />
      <span>flip vertical</span>
    </div>
    <div class="item">
      <PlIcon name="external-link" size="xl" flip="both" />
      <span>flip both</span>
    </div>
  </div>
</template>

<style scoped>
.demo-transforms {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  color: rgb(var(--pl-foreground));
}

.item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  min-width: 92px;
  padding: 10px 8px;
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-sm, 6px);
}
</style>
