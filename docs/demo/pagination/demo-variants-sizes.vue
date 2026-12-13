<template>
  <div class="demo-stack">
    <div v-for="variant in variants" :key="variant" class="demo-row">
      <span class="demo-label">variant="{{ variant }}"</span>
      <PlPagination :total="80" :default-current-page="2" :variant="variant" />
    </div>

    <div class="demo-row">
      <span class="demo-label">尺寸对比（xs / small / default / large）</span>
      <div class="demo-sizes">
        <PlPagination
          v-for="size in sizes"
          :key="size"
          :total="60"
          :default-current-page="2"
          :size="size"
          show-size-changer
          show-quick-jumper
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PlPagination, type PaginationSize, type PaginationVariant } from 'peili-ui';

const variants: PaginationVariant[] = ['default', 'outline', 'filled', 'ghost'];
const sizes: PaginationSize[] = ['xs', 'small', 'default', 'large'];
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-sizes {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
