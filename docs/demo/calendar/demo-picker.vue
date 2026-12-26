<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const value = ref<string | null>(null);
const visibleLog = ref('面板已关闭');

function onVisibleChange(visible: boolean) {
  visibleLog.value = visible ? '面板已打开' : '面板已关闭';
}
</script>

<template>
  <div class="demo-stack">
    <div class="field">
      <label for="calendar-picker-date" class="field-label">出行日期</label>
      <PlCalendar
        id="calendar-picker-date"
        v-model="value"
        :inline="false"
        clearable
        @visible-change="onVisibleChange"
      />
    </div>
    <span class="demo-hint">已选日期：{{ value ?? '（未选择）' }} · {{ visibleLog }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 320px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
