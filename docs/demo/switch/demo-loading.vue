<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch, type SwitchValue } from 'peili-ui';

const asyncVal = ref(false);
const shouldFail = ref(false);
const log = ref('点击下方开关模拟异步接口校验（约 600ms）');

function beforeAsyncToggle(nextVal: SwitchValue): Promise<boolean> {
  log.value = `正在请求切换为「${nextVal ? '开启' : '关闭'}」…`;
  return new Promise((resolve) => {
    window.setTimeout(() => {
      if (shouldFail.value) {
        log.value = '校验失败，已阻止状态切换';
        resolve(false);
        return;
      }
      log.value = `切换成功，当前状态：${nextVal ? '已开启' : '已关闭'}`;
      resolve(true);
    }, 600);
  });
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlSwitch :model-value="true" loading>
        持续加载中
      </PlSwitch>
      <PlSwitch v-model="asyncVal" :before-change="beforeAsyncToggle">
        异步拦截切换
      </PlSwitch>
      <PlSwitch v-model="shouldFail" variant="destructive" size="small">
        模拟接口失败
      </PlSwitch>
    </div>
    <span class="demo-hint">{{ log }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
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
