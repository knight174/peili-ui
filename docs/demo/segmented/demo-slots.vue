<script setup lang="ts">
import { ref } from 'vue';
import { PlIcon, PlSegmented, type SegmentedValue } from 'peili-ui';

const iconMode = ref<SegmentedValue>('edit');
const optionMode = ref<SegmentedValue>('edit');
const loadingValue = ref<SegmentedValue>('edit');

const options = [
  { label: '预览', value: 'preview', icon: 'eye' },
  { label: '编辑', value: 'edit', icon: 'edit' },
  { label: '发布', value: 'publish', icon: 'check' },
];
</script>

<template>
  <div class="demo-stack">
    <PlSegmented
      v-model="iconMode"
      :options="options"
      aria-label="自定义图标"
    >
      <template #icon="{ option }">
        <PlIcon
          v-if="option.icon"
          :name="option.icon"
        />
      </template>
    </PlSegmented>

    <PlSegmented
      v-model="optionMode"
      :options="options"
      aria-label="自定义选项"
    >
      <template #option="{ option, active }">
        <span class="custom-option" :data-active="active">
          <PlIcon
            v-if="option.icon"
            :name="option.icon"
          />
          <span>{{ option.label }}</span>
          <span
            v-if="active"
            class="custom-badge"
          >当前</span>
        </span>
      </template>
    </PlSegmented>

    <PlSegmented
      v-model="loadingValue"
      loading
      :options="options"
      aria-label="自定义加载指示器"
    >
      <template #loading>
        <PlIcon
          name="refresh"
          spin
        />
      </template>
    </PlSegmented>

    <span class="demo-hint">图标模式：{{ iconMode }} / 选项模式：{{ optionMode }}</span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}

.custom-option {
  display: inline-flex;
  gap: 6px;
  align-items: center;
}

.custom-badge {
  padding-inline: 4px;
  font-size: 0.6875rem;
  color: rgb(var(--pl-primary));
  background-color: rgb(var(--pl-primary) / 0.12);
  border-radius: var(--pl-radius-sm);
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
