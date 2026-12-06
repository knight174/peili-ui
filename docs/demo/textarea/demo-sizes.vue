<script setup lang="ts">
import { ref } from 'vue';
import { PlTextarea } from 'peili-ui';

const xsVal = ref('');
const smVal = ref('');
const mdVal = ref('');
const lgVal = ref('');
</script>

<template>
  <div class="demo-stack">
    <PlTextarea v-model="xsVal" size="xs" :rows="2" placeholder="超小尺寸 xs" />
    <PlTextarea v-model="smVal" size="small" :rows="2" placeholder="小型尺寸 small" />
    <PlTextarea v-model="mdVal" size="default" :rows="2" placeholder="默认尺寸 default" />
    <PlTextarea v-model="lgVal" size="large" :rows="2" placeholder="大型尺寸 large" />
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
