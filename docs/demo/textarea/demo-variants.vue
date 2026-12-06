<script setup lang="ts">
import { ref } from 'vue';
import { PlTextarea } from 'peili-ui';

const outlineVal = ref('');
const filledVal = ref('');
const ghostVal = ref('');
</script>

<template>
  <div class="demo-stack">
    <PlTextarea v-model="outlineVal" variant="outline" :rows="2" placeholder="默认描边样式（outline）" />
    <PlTextarea v-model="filledVal" variant="filled" :rows="2" placeholder="填充浅底样式（filled）" />
    <PlTextarea v-model="ghostVal" variant="ghost" :rows="2" placeholder="无边框透明样式（ghost）" />
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}
</style>
