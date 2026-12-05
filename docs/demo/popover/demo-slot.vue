<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlPopover } from 'peili-ui';

const status = ref('等待操作');

function onConfirm(close: () => void) {
  status.value = '已确认删除';
  close();
}

function onCancel(close: () => void) {
  status.value = '已取消';
  close();
}
</script>

<template>
  <div class="demo-row">
    <PlPopover
      variant="destructive"
      trigger="click"
      placement="bottom-start"
      :width="280"
      show-close
    >
      <PlButton variant="destructive">
        删除记录
      </PlButton>

      <template #prefix>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M8 5v3.5M8 11h.01"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </template>

      <template #title>
        确认删除此记录？
      </template>

      <template #suffix>
        <span class="demo-badge">不可恢复</span>
      </template>

      <template #content>
        <p class="confirm-text">
          删除后关联的草稿与历史快照将一并清除，请确认是否继续。
        </p>
      </template>

      <template #footer="{ close }">
        <PlButton variant="secondary" size="small" @click="onCancel(close)">
          取消
        </PlButton>
        <PlButton variant="destructive" size="small" @click="onConfirm(close)">
          确认删除
        </PlButton>
      </template>
    </PlPopover>

    <span class="demo-hint">状态：{{ status }}</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-badge {
  padding: 1px 6px;
  font-size: 11px;
  color: rgb(var(--pl-destructive));
  background-color: rgb(var(--pl-destructive) / 0.12);
  border-radius: var(--pl-radius-sm);
}

.confirm-text {
  margin: 0;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
