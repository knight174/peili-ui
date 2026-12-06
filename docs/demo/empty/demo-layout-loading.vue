<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlEmpty } from 'peili-ui';

const loading = ref(false);

function triggerRefresh() {
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
  }, 900);
}
</script>

<template>
  <div class="empty-layout-stack">
    <PlEmpty
      layout="horizontal"
      surface="card"
      size="small"
      icon="bell"
      variant="info"
      :loading="loading"
      title="消息收件箱为空"
      description="所有系统通知与审批提醒都已处理完毕。"
    >
      <PlButton size="small" variant="outline" :loading="loading" @click="triggerRefresh">
        刷新检查
      </PlButton>
    </PlEmpty>
  </div>
</template>

<style scoped>
.empty-layout-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
