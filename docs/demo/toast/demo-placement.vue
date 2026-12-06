<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlToaster, useToast } from 'peili-ui';
import type { ToastPlacement } from 'peili-ui';

const placement = ref<ToastPlacement>('top-end');
const { toast } = useToast('demo-placement');

const topPlacements: { value: ToastPlacement; label: string }[] = [
  { value: 'top-start', label: 'Top Start' },
  { value: 'top', label: 'Top' },
  { value: 'top-end', label: 'Top End' },
];

const bottomPlacements: { value: ToastPlacement; label: string }[] = [
  { value: 'bottom-start', label: 'Bottom Start' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'bottom-end', label: 'Bottom End' },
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
    <div class="demo-row">
      <PlButton
        v-for="item in topPlacements"
        :key="item.value"
        :variant="placement === item.value ? 'default' : 'secondary'"
        size="small"
        @click="openAt(item.value, item.label)"
      >
        {{ item.label }}
      </PlButton>
    </div>

    <div class="demo-row">
      <PlButton
        v-for="item in bottomPlacements"
        :key="item.value"
        :variant="placement === item.value ? 'default' : 'secondary'"
        size="small"
        @click="openAt(item.value, item.label)"
      >
        {{ item.label }}
      </PlButton>
    </div>
  </div>

  <PlToaster toaster-id="demo-placement" :placement="placement" />
</template>

<style scoped>
.demo-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
