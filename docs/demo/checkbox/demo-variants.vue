<script setup lang="ts">
import { ref } from 'vue';
import { PlCheckbox } from 'peili-ui';

const vDefault = ref(true);
const vSuccess = ref(true);
const vWarning = ref(true);
const vDestructive = ref(true);
const vOutline = ref(true);
</script>

<template>
  <div class="demo-row">
    <PlCheckbox v-model="vDefault" variant="default">
      默认
    </PlCheckbox>
    <PlCheckbox v-model="vSuccess" variant="success">
      成功
    </PlCheckbox>
    <PlCheckbox v-model="vWarning" variant="warning">
      警告
    </PlCheckbox>
    <PlCheckbox v-model="vDestructive" variant="destructive">
      危险
    </PlCheckbox>
    <PlCheckbox v-model="vOutline" variant="outline">
      描边
    </PlCheckbox>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  align-items: center;
}
</style>
