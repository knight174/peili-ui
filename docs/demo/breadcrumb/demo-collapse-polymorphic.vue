<template>
  <div class="demo-stack">
    <div class="demo-row">
      <span class="demo-label">数据驱动 + 长路径自动折叠（点击 … 展开）</span>
      <PlBreadcrumb
        ref="breadcrumbRef"
        :items="trailItems"
        :max-items="4"
        separator="chevron"
        max-item-width="110px"
        @item-click="onItemClick"
        @expand="expanded = true"
      />
      <div class="demo-controls">
        <PlButton v-if="expanded" size="xs" variant="outline" @click="resetCollapse">
          重新折叠
        </PlButton>
        <span class="demo-status">{{ statusText }}</span>
      </div>
    </div>

    <div class="demo-row">
      <span class="demo-label">asChild 透传与禁用态</span>
      <PlBreadcrumb separator="›">
        <PlBreadcrumbItem as-child>
          <a href="#router-home" @click.prevent="statusText = '通过 asChild 渲染自定义链接'">
            自定义路由链接
          </a>
        </PlBreadcrumbItem>
        <PlBreadcrumbItem href="#locked" disabled>
          无权限目录
        </PlBreadcrumbItem>
        <PlBreadcrumbItem current>
          当前详情
        </PlBreadcrumbItem>
      </PlBreadcrumb>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  PlBreadcrumb,
  PlBreadcrumbItem,
  PlButton,
  type BreadcrumbExpose,
  type BreadcrumbItemData,
} from 'peili-ui';

const breadcrumbRef = ref<BreadcrumbExpose>();
const expanded = ref(false);
const statusText = ref('长祖先名称会单行省略，当前页保持完整显示');

const trailItems: BreadcrumbItemData[] = [
  { label: '控制中心', href: '#console' },
  { label: '企业级研发平台', href: '#platform' },
  { label: '前端基础设施团队', href: '#infra' },
  { label: '设计系统文档站', href: '#docs' },
  { label: 'Breadcrumb 面包屑详情' },
];

function onItemClick(item: BreadcrumbItemData, e: MouseEvent) {
  e.preventDefault();
  statusText.value = `点击了「${item.label}」`;
}

function resetCollapse() {
  breadcrumbRef.value?.collapse();
  expanded.value = false;
}
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.demo-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-controls {
  display: flex;
  gap: 10px;
  align-items: center;
}

.demo-status {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
