<script setup lang="ts">
import { ref } from 'vue';
import { PlCheckbox, type CheckboxValue } from 'peili-ui';

const syncVal = ref(false);
const message = ref('点击异步复选框体验 600ms 加载态，勾选状态受接口结果控制。');

function handleBeforeChange(next: CheckboxValue) {
  message.value = `正在保存状态（目标：${next ? '已勾选' : '未勾选'}）...`;
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      message.value = `状态已更新为：${next ? '已勾选' : '未勾选'}`;
      resolve(true);
    }, 600);
  });
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlCheckbox :model-value="false" loading>
        加载中（未勾选）
      </PlCheckbox>
      <PlCheckbox :model-value="true" loading>
        加载中（已勾选）
      </PlCheckbox>
      <PlCheckbox v-model="syncVal" :before-change="handleBeforeChange">
        异步拦截切换
      </PlCheckbox>
    </div>
    <span class="demo-hint">{{ message }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  align-items: center;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
