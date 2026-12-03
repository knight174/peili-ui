<script setup lang="ts">
import { ref } from 'vue';
import { PlInput } from 'peili-ui';

const domain = ref('peili-ui');
const secret = ref('');
</script>

<template>
  <div class="demo-stack">
    <PlInput v-model="domain" placeholder="输入子域名">
      <template #prefix>
        https://
      </template>
      <template #suffix>
        .dev
      </template>
    </PlInput>
    <PlInput
      v-model="secret"
      type="password"
      :maxlength="16"
      clearable
      placeholder="输入密码（最多 16 位）"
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
