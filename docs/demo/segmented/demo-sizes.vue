<script setup lang="ts">
import { ref } from 'vue';
import { PlSegmented, type SegmentedSize, type SegmentedValue } from 'peili-ui';

const sizes: SegmentedSize[] = ['xs', 'small', 'default', 'large'];
const values = ref<{ [key in SegmentedSize]: SegmentedValue }>({
  xs: 'a',
  small: 'a',
  default: 'a',
  large: 'a',
});

const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c' },
];
</script>

<template>
  <div class="demo-stack">
    <div
      v-for="size in sizes"
      :key="size"
      class="demo-row"
    >
      <span class="demo-label">{{ size }}</span>
      <PlSegmented
        v-model="values[size]"
        :size="size"
        :options="options"
        :aria-label="`尺寸 ${size}`"
      />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.demo-label {
  flex-shrink: 0;
  inline-size: 64px;
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
