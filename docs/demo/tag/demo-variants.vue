<script setup lang="ts">
import { PlTag, type TagAppearance, type TagVariant } from 'peili-ui';

const variants: TagVariant[] = [
  'default',
  'secondary',
  'inverted',
  'primary',
  'destructive',
  'success',
  'warning',
  'info',
];

const appearances: TagAppearance[] = ['soft', 'outline', 'solid'];
</script>

<template>
  <div class="tag-variants-stack">
    <div v-for="appearance in appearances" :key="appearance" class="tag-variants-row">
      <span class="tag-variants-label">{{ appearance }}</span>
      <PlTag
        v-for="variant in variants"
        :key="variant"
        :variant="variant"
        :appearance="appearance"
      >
        {{ variant }}
      </PlTag>
    </div>
  </div>
</template>

<style scoped>
.tag-variants-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tag-variants-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.tag-variants-label {
  min-inline-size: 64px;
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
