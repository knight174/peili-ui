<script setup lang="ts">
import { ref } from 'vue';
import { PlTextarea } from 'peili-ui';

const remark = ref('');
</script>

<template>
  <div class="demo-field">
    <label for="textarea-remark" class="demo-label">
      项目备注
    </label>
    <PlTextarea
      id="textarea-remark"
      v-model="remark"
      name="remark"
      placeholder="请输入项目背景、验收标准或其他补充说明..."
      aria-describedby="textarea-remark-hint"
    />
    <span id="textarea-remark-hint" class="demo-hint">
      支持纵向拖拽调整高度；当前已输入 {{ remark.length }} 字。
    </span>
  </div>
</template>

<style scoped>
.demo-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 480px;
}

.demo-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}

.demo-hint {
  font-size: 0.8125rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
