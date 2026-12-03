<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const value = ref('点击右侧清空');
</script>

<template>
  <div class="demo-box">
    <PlInput v-model="value" clearable placeholder="可清空输入框" />
  </div>
</template>

<style scoped>
.demo-box {
  max-width: 320px;
}
</style>
