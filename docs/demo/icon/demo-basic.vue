<script setup lang="ts">
import { ref } from 'vue';
import { PlIcon, getRegisteredIconNames } from 'peili-ui';

const iconNames = getRegisteredIconNames();
const selectedName = ref('');

function onSelect(name: string) {
  selectedName.value = name;
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(`<PlIcon name="${name}" />`).catch(() => {});
  }
}
</script>

<template>
  <div class="demo-icon-basic">
    <p class="demo-inline-text">
      <PlIcon name="info" variant="primary" />
      <span>图标默认随当前字号自动对齐；点击下方图标可预览并复制用法：</span>
      <code v-if="selectedName">&lt;PlIcon name="{{ selectedName }}" /&gt;</code>
      <span v-else class="demo-hint">暂未选择</span>
    </p>
    <div class="icon-grid">
      <button
        v-for="name in iconNames"
        :key="name"
        type="button"
        class="icon-tile"
        :class="{ 'is-active': selectedName === name }"
        @click="onSelect(name)"
      >
        <PlIcon :name="name" size="large" />
        <span class="icon-tile__name">{{ name }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.demo-icon-basic {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-inline-text {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin: 0;
  font-size: 14px;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  color: rgb(var(--pl-muted-foreground));
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 8px;
}

.icon-tile {
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: center;
  padding: 12px 6px;
  color: rgb(var(--pl-foreground));
  cursor: pointer;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-sm, 6px);
  transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
}

.icon-tile:hover,
.icon-tile.is-active {
  color: rgb(var(--pl-primary));
  background-color: rgb(var(--pl-accent));
  border-color: rgb(var(--pl-primary));
}

.icon-tile:focus-visible {
  outline: 2px solid rgb(var(--pl-ring));
  outline-offset: 2px;
}

.icon-tile__name {
  font-size: 11px;
  color: rgb(var(--pl-muted-foreground));
  word-break: break-all;
}
</style>
