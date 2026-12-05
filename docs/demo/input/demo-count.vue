<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const title = ref('PeiliUI 设计系统');
const tag = ref('vue3');
</script>

<template>
  <div class="demo-stack">
    <PlInput
      v-model="title"
      :maxlength="20"
      show-count
      clearable
      placeholder="最多输入 20 个字符"
    />
    <PlInput
      v-model="tag"
      show-count
      placeholder="仅统计当前字符数"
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
