<script setup lang="ts">
import { ref } from 'vue';
import { PlSwitch } from 'peili-ui';

const defaultVal = ref(true);
const successVal = ref(true);
const warningVal = ref(true);
const destructiveVal = ref(true);
const outlineVal = ref(true);
</script>

<template>
  <div class="demo-row">
    <PlSwitch v-model="defaultVal" variant="default">
      默认
    </PlSwitch>
    <PlSwitch v-model="successVal" variant="success">
      成功
    </PlSwitch>
    <PlSwitch v-model="warningVal" variant="warning">
      警告
    </PlSwitch>
    <PlSwitch v-model="destructiveVal" variant="destructive">
      危险
    </PlSwitch>
    <PlSwitch v-model="outlineVal" variant="outline">
      描边
    </PlSwitch>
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
