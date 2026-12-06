<script setup lang="ts">
import { ref } from 'vue';
import { PlBadge, PlButton } from 'peili-ui';

const count = ref(5);
const zeroCount = ref(0);
const showZero = ref(false);
</script>

<template>
  <div class="badge-demo-stack">
    <div class="badge-demo-row">
      <PlBadge :value="count" variant="destructive">
        <PlButton variant="outline">
          消息
        </PlButton>
      </PlBadge>
      <PlBadge :value="120" :max="99" variant="destructive">
        <PlButton variant="outline">
          工单
        </PlButton>
      </PlBadge>
      <PlBadge value="NEW" variant="primary">
        <PlButton variant="outline">
          功能更新
        </PlButton>
      </PlBadge>
      <PlBadge :value="zeroCount" :show-zero="showZero" variant="destructive">
        <PlButton variant="outline">
          待办
        </PlButton>
      </PlBadge>
    </div>

    <div class="badge-demo-controls">
      <PlButton size="small" variant="outline" @click="count = Math.max(0, count - 1)">
        -1
      </PlButton>
      <PlButton size="small" variant="outline" @click="count += 1">
        +1
      </PlButton>
      <PlButton size="small" variant="secondary" @click="showZero = !showZero">
        {{ showZero ? '隐藏 0 值' : '显示 0 值' }}
      </PlButton>
      <span class="badge-demo-hint">当前计数：{{ count }}</span>
    </div>
  </div>
</template>

<style scoped>
.badge-demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.badge-demo-row,
.badge-demo-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.badge-demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
