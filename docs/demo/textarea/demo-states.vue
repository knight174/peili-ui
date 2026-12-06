<script setup lang="ts">
import { ref } from 'vue';
import { PlTextarea } from 'peili-ui';

const errVal = ref('内容过短');
const warnVal = ref('建议补充更多上下文细节');
const okVal = ref('校验通过的文本内容');
</script>

<template>
  <div class="demo-stack">
    <PlTextarea model-value="禁用状态内容，无法编辑" :rows="2" disabled />
    <PlTextarea model-value="只读状态内容，可选中复制但不可修改" :rows="2" readonly />
    <PlTextarea model-value="正在自动保存草稿..." :rows="2" loading show-count />
    <PlTextarea v-model="errVal" :rows="2" status="error" placeholder="错误状态" />
    <PlTextarea v-model="warnVal" :rows="2" status="warning" placeholder="警告状态" />
    <PlTextarea v-model="okVal" :rows="2" status="success" placeholder="成功状态" />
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
