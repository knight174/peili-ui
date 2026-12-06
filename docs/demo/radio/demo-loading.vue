<script setup lang="ts">
import { ref } from 'vue';
import { PlRadio, PlRadioGroup, type RadioValue } from 'peili-ui';

const env = ref<RadioValue>('staging');
const hint = ref('点击其他环境体验 600ms 异步切换拦截（生产环境将被拦截取消）。');

function handleBeforeChange(next: RadioValue) {
  hint.value = `正在校验切换至 ${String(next)}...`;
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      if (next === 'prod') {
        hint.value = '切换至生产环境已被安全策略拦截，保持当前环境。';
        resolve(false);
        return;
      }
      hint.value = `已切换至：${String(next)}`;
      resolve(true);
    }, 600);
  });
}
</script>

<template>
  <div class="demo-stack">
    <PlRadioGroup v-model="env" :before-change="handleBeforeChange" aria-label="部署环境">
      <PlRadio value="dev">
        开发环境
      </PlRadio>
      <PlRadio value="staging">
        预发环境
      </PlRadio>
      <PlRadio value="prod" variant="destructive">
        生产环境（拦截演示）
      </PlRadio>
    </PlRadioGroup>
    <span class="demo-hint">{{ hint }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
