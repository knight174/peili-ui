<script setup lang="ts">
import { ref } from 'vue';
import { PlSlider } from 'peili-ui';

const volume = ref(42);
</script>

<template>
  <div class="demo-stack">
    <PlSlider v-model="volume" name="volume">
      系统音量
    </PlSlider>

    <span class="demo-hint">
      当前值：{{ volume }}
    </span>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-inline-size: 420px;
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
