<script setup lang="ts">
import { PlIcon, registerIcon } from 'peili-ui';

registerIcon('demo-sparkle', {
  elements: [
    {
      tag: 'path',
      attrs: {
        d: 'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z',
      },
    },
  ],
});

const maskSvgUri =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'%3E%3Cpath d='M12 2 2 7l10 5 10-5-10-5Zm0 9.5L4 7.5v9l8 4 8-4v-9l-8 4Z'/%3E%3C/svg%3E";

const multiColorSvgUri =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%23245A8D'/%3E%3Cpath d='m8 12 3 3 5-6' fill='none' stroke='%23FFFFFF' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
</script>

<template>
  <div class="demo-sources">
    <svg width="0" height="0" style="position: absolute" aria-hidden="true">
      <symbol id="pl-demo-diamond" viewBox="0 0 24 24">
        <polygon
          points="12 2 22 12 12 22 2 12"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linejoin="round"
        />
      </symbol>
    </svg>

    <div class="source-card">
      <PlIcon size="xl" variant="primary" label="内联 SVG">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      </PlIcon>
      <span>默认插槽 SVG</span>
    </div>

    <div class="source-card">
      <PlIcon name="demo-sparkle" size="xl" variant="warning" label="已注册图标" />
      <span>registerIcon</span>
    </div>

    <div class="source-card">
      <PlIcon symbol="#pl-demo-diamond" size="xl" variant="info" label="Symbol 引用" />
      <span>SVG symbol</span>
    </div>

    <div class="source-card">
      <PlIcon :src="maskSvgUri" size="xl" variant="success" label="CSS Mask 图标" />
      <span>src (mask)</span>
    </div>

    <div class="source-card">
      <PlIcon :src="multiColorSvgUri" color-mode="original" size="xl" label="多色图标" />
      <span>src (original)</span>
    </div>

    <div class="source-card">
      <PlIcon name="unregistered-icon" size="xl" variant="muted">
        <template #fallback>
          <span class="fallback-mark">?</span>
        </template>
      </PlIcon>
      <span>#fallback 兜底</span>
    </div>
  </div>
</template>

<style scoped>
.demo-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: rgb(var(--pl-foreground));
}

.source-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  min-width: 108px;
  padding: 12px 10px;
  font-size: 12px;
  color: rgb(var(--pl-muted-foreground));
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-sm, 6px);
}

.fallback-mark {
  font-size: 14px;
  font-weight: 600;
}
</style>
