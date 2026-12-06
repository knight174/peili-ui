<script setup lang="ts">
import { ref } from 'vue';
import { PlRadio, PlRadioGroup, type RadioValue } from 'peili-ui';

const delivery = ref<RadioValue>('standard');
</script>

<template>
  <div class="demo-card">
    <div class="demo-title">
      配送方式（垂直通栏 + 辅助说明 + 标签前置）
    </div>
    <PlRadioGroup
      v-model="delivery"
      name="delivery"
      orientation="vertical"
      label-placement="start"
      block
      aria-label="配送方式"
    >
      <PlRadio value="standard">
        标准快递（免运费）
        <template #description>
          预计 2–3 个工作日送达，支持实时物流追踪
        </template>
      </PlRadio>
      <PlRadio value="express">
        次日达特快
        <template #description>
          当日 18:00 前下单，次日中午前送达
        </template>
      </PlRadio>
      <PlRadio value="pickup" disabled>
        门店自提（暂不可用）
        <template #description>
          当前城市暂无可预约自提点
        </template>
      </PlRadio>
    </PlRadioGroup>
    <span class="demo-hint">当前选择：{{ delivery }}</span>
  </div>
</template>

<style scoped>
.demo-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
  padding: 16px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-md, 8px);
}

.demo-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
