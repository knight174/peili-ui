<script setup lang="ts">
import { ref } from 'vue';
import { PlButton } from 'peili-ui';

const submitting = ref(false);
const statusText = ref('点击右侧按钮模拟异步提交');

function handleSubmit() {
  submitting.value = true;
  statusText.value = '正在提交，期间按钮保持可聚焦并阻止重复点击…';
  window.setTimeout(() => {
    submitting.value = false;
    statusText.value = '提交完成';
  }, 1500);
}
</script>

<template>
  <div class="demo-loading">
    <div class="btns">
      <PlButton loading>
        加载中
      </PlButton>
      <PlButton variant="secondary" loading>
        同步中
      </PlButton>
      <PlButton variant="outline" icon loading aria-label="刷新中" />
      <PlButton :loading="submitting" @click="handleSubmit">
        {{ submitting ? '提交中…' : '提交表单' }}
      </PlButton>
    </div>
    <p class="status">
      {{ statusText }}
    </p>
  </div>
</template>

<style scoped>
.demo-loading {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.status {
  margin: 0;
  font-size: 0.875rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
