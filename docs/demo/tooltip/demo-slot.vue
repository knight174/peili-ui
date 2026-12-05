<script setup lang="ts">
import { PlButton, PlTooltip } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlTooltip content="快速打开命令面板">
      <template #prefix>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M10.5 10.5L14 14"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </template>
      <template #suffix>
        <kbd class="demo-kbd">⌘K</kbd>
      </template>
      <PlButton variant="outline">
        前后缀与快捷键
      </PlButton>
    </PlTooltip>

    <PlTooltip variant="outline" :max-width="220">
      <template #content>
        <div class="demo-rich-title">
          自动换行与最大宽度
        </div>
        <div class="demo-rich-desc">
          通过 #content 插槽可渲染多行结构化说明，并可通过 max-width 约束宽度。
        </div>
      </template>
      <PlButton variant="outline">
        多行富文本内容
      </PlButton>
    </PlTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.demo-kbd {
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  font-family: inherit;
  font-size: 11px;
  line-height: 1.4;
  border: 1px solid currentColor;
  border-radius: var(--pl-radius-xs, 2px);
  opacity: 0.85;
}

.demo-rich-title {
  font-weight: 600;
}

.demo-rich-desc {
  margin-top: 2px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
