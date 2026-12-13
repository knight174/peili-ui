<template>
  <div class="demo-stack">
    <PlBreadcrumb>
      <PlBreadcrumbItem href="#home" @click.prevent="onVisit('首页')">
        首页
      </PlBreadcrumbItem>
      <PlBreadcrumbItem href="#docs" @click.prevent="onVisit('组件文档')">
        组件文档
      </PlBreadcrumbItem>
      <PlBreadcrumbItem href="#nav" @click.prevent="onVisit('导航组件')">
        导航组件
      </PlBreadcrumbItem>
      <PlBreadcrumbItem href="#breadcrumb" current @click.prevent="onVisit('面包屑')">
        面包屑
      </PlBreadcrumbItem>
    </PlBreadcrumb>
    <p class="demo-status">
      最近点击：{{ lastVisited }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlBreadcrumb, PlBreadcrumbItem } from 'peili-ui';

const lastVisited = ref('暂无');

function onVisit(name: string) {
  lastVisited.value = name;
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
