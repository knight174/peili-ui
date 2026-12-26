<script setup lang="ts">
import { ref } from 'vue';
import { PlCalendar } from 'peili-ui';

const errorValue = ref<string | null>('2026-12-26');
const warningValue = ref<string | null>('2026-12-26');
const successValue = ref<string | null>('2026-12-26');
const inlineError = ref<string | null>('2026-12-26');
</script>

<template>
  <div class="demo-stack">
    <PlCalendar v-model="errorValue" :inline="false" status="error" />
    <PlCalendar v-model="warningValue" :inline="false" status="warning" />
    <PlCalendar v-model="successValue" :inline="false" status="success" />
    <PlCalendar v-model="inlineError" status="error" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 320px;
  align-items: flex-start;
}
</style>
