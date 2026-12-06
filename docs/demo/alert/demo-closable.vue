<script setup lang="ts">
import { ref } from 'vue';
import { PlAlert, PlButton } from 'peili-ui';

const visible = ref(true);
const guardVisible = ref(true);
const blockClose = ref(false);
const statusText = ref('提示当前处于显示状态');

function handleBeforeClose() {
  statusText.value = '正在校验是否允许关闭...';
  return new Promise<boolean>((resolve) => {
    window.setTimeout(() => {
      if (blockClose.value) {
        statusText.value = 'beforeClose 返回 false，已拦截关闭';
        resolve(false);
      } else {
        statusText.value = '异步校验通过，已关闭提示';
        resolve(true);
      }
    }, 900);
  });
}

function resetAll() {
  visible.value = true;
  guardVisible.value = true;
  statusText.value = '已重新显示全部提示';
}
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      v-model="visible"
      variant="info"
      closable
      title="可关闭提示"
      description="点击右侧关闭按钮，或在聚焦内部控件后按 Escape 键均可关闭。"
      @close="reason => (statusText = `已关闭（原因：${reason}）`)"
    />

    <PlAlert
      v-model="guardVisible"
      variant="warning"
      closable
      title="带异步拦截的关闭（beforeClose）"
      description="关闭前等待异步校验完成，期间自动进入加载态并阻止重复点击。"
      :before-close="handleBeforeClose"
    />

    <div class="demo-row">
      <PlButton size="small" variant="outline" @click="resetAll">
        重置显示
      </PlButton>
      <PlButton
        size="small"
        variant="secondary"
        @click="blockClose = !blockClose"
      >
        {{ blockClose ? '当前策略：拦截关闭' : '当前策略：允许关闭' }}
      </PlButton>
    </div>

    <span class="demo-hint">{{ statusText }}</span>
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
  gap: 8px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
