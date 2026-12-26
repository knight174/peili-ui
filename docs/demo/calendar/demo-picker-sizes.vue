<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar, type CalendarSize } from 'peili-ui';

const sizes: CalendarSize[] = ['xs', 'small', 'default', 'large'];
const values = ref<{ [K in CalendarSize]: string | null }>({
  xs: '2026-12-26',
  small: '2026-12-26',
  default: '2026-12-26',
  large: '2026-12-26',
});
</script>

<template>
  <div class="demo-stack">
    <PlCalendar
      v-for="size in sizes"
      :key="size"
      v-model="values[size]"
      :inline="false"
      :size="size"
    />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 320px;
}
</style>
