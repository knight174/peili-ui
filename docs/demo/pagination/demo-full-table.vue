<template>
  <div class="demo-stack">
    <PlPagination
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :total="268"
      :page-sizes="[10, 20, 50, 100]"
      show-total
      show-size-changer
      show-quick-jumper
      align="end"
      block
    >
      <template #total="{ total, range }">
        第 {{ range[0] }}-{{ range[1] }} 条 / 共 {{ total }} 条
      </template>
    </PlPagination>

    <p class="demo-status">
      当前页码：{{ currentPage }} · 每页条数：{{ pageSize }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlPagination } from 'peili-ui';

const currentPage = ref(3);
const pageSize = ref(20);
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
