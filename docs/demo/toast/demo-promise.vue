<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlToaster, useToast } from 'peili-ui';

const { toast } = useToast('demo-promise');
const statusText = ref('点击按钮体验异步任务状态流转');

function mockTask(shouldSucceed: boolean) {
  return new Promise<string>((resolve, reject) => {
    window.setTimeout(() => {
      if (shouldSucceed) {
        resolve('任务编号 #2026-08');
      } else {
        reject(new Error('远端服务返回 503，请稍后重试'));
      }
    }, 1400);
  });
}

async function runPromise(shouldSucceed: boolean) {
  statusText.value = '异步任务执行中...';
  try {
    const res = await toast.promise(mockTask(shouldSucceed), {
      loading: {
        title: '正在导出数据...',
        description: '加载期间会自动阻止误关闭并设置 aria-busy="true"。',
      },
      success: data => ({
        title: '导出完成',
        description: `已生成下载文件（${data}）`,
      }),
      error: (err: Error) => ({
        title: '导出失败',
        description: err.message,
      }),
    });
    statusText.value = `执行成功：${res}`;
  } catch (err) {
    statusText.value = `执行失败：${(err as Error).message}`;
  }
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlButton @click="runPromise(true)">
        模拟异步成功
      </PlButton>
      <PlButton variant="destructive" @click="runPromise(false)">
        模拟异步失败
      </PlButton>
    </div>

    <span class="demo-hint">{{ statusText }}</span>
  </div>

  <PlToaster toaster-id="demo-promise" />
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
  gap: 10px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
