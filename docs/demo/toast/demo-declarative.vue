<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlIcon, PlToast } from 'peili-ui';

const open = ref(false);
const lastReason = ref('尚未关闭');

function onClose(reason: string) {
  lastReason.value = `关闭原因：${reason}`;
}
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <PlToast
        v-model="open"
        as="article"
        as-child
        variant="success"
        placement="bottom-right"
        :duration="5000"
        show-progress
        @close="onClose"
      >
        <template #trigger>
          <PlButton>
            {{ open ? '通知已打开' : '通过 #trigger（asChild）打开独立通知' }}
          </PlButton>
        </template>

        <template #prefix>
          <PlIcon name="bell" decorative />
        </template>

        <template #title>
          声明式独立轻提示
        </template>

        使用独立 Top Layer <code>popover="manual"</code> 渲染，并自定义了前后缀与标题插槽。

        <template #suffix="{ close }">
          <PlButton size="xs" variant="outline" @click="close('action')">
            知道了
          </PlButton>
        </template>
      </PlToast>
    </div>

    <span class="demo-hint">{{ lastReason }}</span>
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
  gap: 10px;
  align-items: center;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
