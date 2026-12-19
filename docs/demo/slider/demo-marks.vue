<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const level = ref(50);
</script>

<template>
  <div class="demo-stack">
    <PlSlider
      v-model="level"
      :marks="{ 0: '低', 25: '较弱', 50: '中', 75: '较强', 100: '高' }"
      show-value
    >
      信号强度
    </PlSlider>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-inline-size: 480px;
}
</style>
