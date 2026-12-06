<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlProgress } from 'peili-ui';

const percentage = ref(45);

function decrease() {
  percentage.value = Math.max(0, percentage.value - 10);
}

function increase() {
  percentage.value = Math.min(100, percentage.value + 10);
}

function formatFiles(value: number) {
  const finished = Math.round((value / 100) * 5);
  return `${finished} / 5 文件`;
}
</script>

<template>
  <div class="progress-basic-wrap">
    <PlProgress :percentage="percentage" label="基础任务进度" />

    <PlProgress :percentage="percentage" :format="formatFiles">
      <template #label>
        资源包上传
      </template>
    </PlProgress>

    <div class="progress-basic-actions">
      <PlButton variant="outline" size="small" :disabled="percentage <= 0" @click="decrease">
        -10%
      </PlButton>
      <PlButton variant="outline" size="small" :disabled="percentage >= 100" @click="increase">
        +10%
      </PlButton>
      <PlButton variant="ghost" size="small" @click="percentage = 45">
        重置
      </PlButton>
    </div>
  </div>
</template>

<style scoped>
.progress-basic-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.progress-basic-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
