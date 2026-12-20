<script setup lang="ts">
import { ref } from 'vue';
import { PlSegmented, type SegmentedValue } from 'peili-ui';

const env = ref<SegmentedValue>('staging');
const staticValue = ref<SegmentedValue>('b');
const hint = ref('点击其他环境体验 600ms 异步切换拦截（生产环境将被拦截取消）。');

const options = [
  { label: '开发', value: 'dev' },
  { label: '预发', value: 'staging' },
  { label: '生产', value: 'prod' },
];

const staticOptions = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c' },
];

function handleBeforeChange(next: SegmentedValue) {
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
    <PlSegmented
      v-model="staticValue"
      loading
      :options="staticOptions"
      aria-label="静态加载"
    />
    <PlSegmented
      v-model="env"
      :options="options"
      :before-change="handleBeforeChange"
      aria-label="部署环境"
    />
    <span class="demo-hint">{{ hint }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
