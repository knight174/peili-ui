<script setup lang="ts">
import { PlBadge, type BadgeAppearance, type BadgeVariant } from 'peili-ui';

const variants: BadgeVariant[] = [
  'default',
  'secondary',
  'inverted',
  'primary',
  'destructive',
  'success',
  'warning',
  'info',
];

const appearances: BadgeAppearance[] = ['solid', 'soft', 'outline'];
</script>

<template>
  <div class="badge-variants-stack">
    <div v-for="appearance in appearances" :key="appearance" class="badge-variants-row">
      <span class="badge-variants-label">{{ appearance }}</span>
      <PlBadge
        v-for="variant in variants"
        :key="variant"
        :variant="variant"
        :appearance="appearance"
        :value="variant"
      />
    </div>
  </div>
</template>

<style scoped>
.badge-variants-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.badge-variants-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.badge-variants-label {
  min-inline-size: 64px;
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
