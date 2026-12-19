<script setup lang="ts">
import { ref } from 'vue';
import { PlInputNumber } from 'peili-ui';

const outline = ref<number | null>(1);
const filled = ref<number | null>(2);
const ghost = ref<number | null>(3);
</script>

<template>
  <div class="demo-stack">
    <PlInputNumber v-model="outline" variant="outline" placeholder="outline" />
    <PlInputNumber v-model="filled" variant="filled" placeholder="filled" />
    <PlInputNumber v-model="ghost" variant="ghost" placeholder="ghost" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 240px;
}
</style>
