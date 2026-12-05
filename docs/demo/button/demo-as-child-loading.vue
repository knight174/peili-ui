<script setup lang="ts">
import { ref } from 'vue';
import { PlButton } from 'peili-ui';

const navigating = ref(false);
const clickCount = ref(0);
const message = ref('点击左侧链接按钮模拟异步校验后再跳转（加载期间重复点击会被拦截）');

function handleNavigate() {
  clickCount.value += 1;
  navigating.value = true;
  message.value = `第 ${clickCount.value} 次触发：校验权限中，期间焦点保留且重复点击不会触发…`;
  window.setTimeout(() => {
    navigating.value = false;
    message.value = `第 ${clickCount.value} 次校验完成，可执行跳转`;
  }, 1500);
}
</script>

<template>
  <div class="demo-as-child-loading">
    <div class="btns">
      <PlButton as-child :loading="navigating" @click="handleNavigate">
        <a href="#api" @click.prevent>
          {{ navigating ? '校验中…' : '前往导出页' }}
        </a>
      </PlButton>

      <PlButton as-child variant="outline" loading>
        <a href="#api" @click.prevent>
          常驻加载链接
        </a>
      </PlButton>

      <PlButton as-child variant="secondary" icon loading aria-label="同步中">
        <a href="#api" @click.prevent>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8a5 5 0 0 1 8.5-3.5L13 6M13 8a5 5 0 0 1-8.5 3.5L3 10"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </PlButton>
    </div>
    <p class="status">
      {{ message }}
    </p>
  </div>
</template>

<style scoped>
.demo-as-child-loading {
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
