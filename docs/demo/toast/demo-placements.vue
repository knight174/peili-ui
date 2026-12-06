<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlToaster, useToast } from 'peili-ui';
import type { ToastPlacement } from 'peili-ui';

const placement = ref<ToastPlacement>('top-right');
const { toast } = useToast('demo-placements');

const placements: { value: ToastPlacement; label: string }[] = [
  { value: 'top-left', label: '左上角' },
  { value: 'top-center', label: '顶部居中' },
  { value: 'top-right', label: '右上角' },
  { value: 'bottom-left', label: '左下角' },
  { value: 'bottom-center', label: '底部居中' },
  { value: 'bottom-right', label: '右下角' },
];

function openAt(target: ToastPlacement, label: string) {
  placement.value = target;
  toast.info({
    title: `当前停靠位置：${label}`,
    description: `placement="${target}"`,
    duration: 3000,
  });
}
</script>

<template>
  <div class="demo-grid">
    <PlButton
      v-for="item in placements"
      :key="item.value"
      :variant="placement === item.value ? 'default' : 'outline'"
      size="small"
      @click="openAt(item.value, item.label)"
    >
      {{ item.label }}
    </PlButton>
  </div>

  <PlToaster toaster-id="demo-placements" :placement="placement" />
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 140px));
  gap: 10px;
}
</style>
