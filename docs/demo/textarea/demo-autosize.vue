<script setup lang="ts">
import { ref } from 'vue';
import { PlTextarea } from 'peili-ui';

const autoText = ref('随着输入内容增减，文本域高度会自动撑开或回缩。');
const boundedText = ref('第一行内容\n第二行内容');
</script>

<template>
  <div class="demo-stack">
    <div class="demo-field">
      <label for="ta-autosize-free" class="demo-label">
        自由自适应高度（autosize）
      </label>
      <PlTextarea
        id="ta-autosize-free"
        v-model="autoText"
        autosize
        placeholder="输入多行文本试试..."
      />
    </div>

    <div class="demo-field">
      <label for="ta-autosize-bound" class="demo-label">
        限制最小 2 行、最大 5 行（超出后滚动）
      </label>
      <PlTextarea
        id="ta-autosize-bound"
        v-model="boundedText"
        :autosize="{ minRows: 2, maxRows: 5 }"
        placeholder="最多自动增高至 5 行..."
      />
    </div>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
}

.demo-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.demo-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: rgb(var(--pl-foreground));
}
</style>
