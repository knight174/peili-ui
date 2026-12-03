<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlOverlay } from 'peili-ui';

const visible = ref(false);
</script>

<template>
  <div>
    <PlButton variant="secondary" @click="visible = true">
      打开强确认遮罩
    </PlButton>
    <PlOverlay v-model="visible" :close-on-click="false">
      <div class="panel" @click.stop>
        <p class="panel-text">
          已禁用点击遮罩关闭，请通过内部按钮退出。
        </p>
        <PlButton @click="visible = false">
          我知道了
        </PlButton>
      </div>
    </PlOverlay>
  </div>
</template>

<style scoped>
.panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  padding: 20px 24px;
  color: rgb(var(--pl-card-foreground));
  background: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.panel-text {
  margin: 0;
}
</style>
