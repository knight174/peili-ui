<script setup lang="ts">
import { PlIcon, type IconVariant } from 'peili-ui';

const variants: Array<{ variant: IconVariant; icon: string; text: string }> = [
  { variant: 'inherit', icon: 'star', text: 'inherit' },
  { variant: 'default', icon: 'home', text: 'default' },
  { variant: 'primary', icon: 'bell', text: 'primary' },
  { variant: 'secondary', icon: 'settings', text: 'secondary' },
  { variant: 'muted', icon: 'clock', text: 'muted' },
  { variant: 'destructive', icon: 'error', text: 'destructive' },
  { variant: 'success', icon: 'success', text: 'success' },
  { variant: 'warning', icon: 'warning', text: 'warning' },
  { variant: 'info', icon: 'info', text: 'info' },
];
</script>

<template>
  <div class="demo-variants">
    <div v-for="item in variants" :key="item.variant" class="variant-item">
      <PlIcon :name="item.icon" :variant="item.variant" size="xl" />
      <span>{{ item.text }}</span>
    </div>
    <div class="variant-item">
      <PlIcon name="heart" size="xl" color="rgb(var(--pl-destructive))" />
      <span>custom color</span>
    </div>
  </div>
</template>

<style scoped>
.demo-variants {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  color: rgb(var(--pl-foreground));
}

.variant-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  min-width: 72px;
  padding: 10px 8px;
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-sm, 6px);
}
</style>
