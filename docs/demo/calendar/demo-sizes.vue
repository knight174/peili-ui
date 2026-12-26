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
  <div class="demo-row">
    <PlCalendar
      v-for="size in sizes"
      :key="size"
      v-model="values[size]"
      :size="size"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
}
</style>
