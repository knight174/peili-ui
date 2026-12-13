<template>
  <div class="demo-stack">
    <PlPagination
      v-model:current-page="currentPage"
      :total="120"
      :page-size="10"
      @change="onChange"
    />
    <p class="demo-status">
      当前第 {{ currentPage }} 页（每页 10 条，共 120 条）{{ log }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlPagination } from 'peili-ui';

const currentPage = ref(1);
const log = ref('');

function onChange(page: number, size: number) {
  log.value = ` · change(${page}, ${size})`;
}
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
