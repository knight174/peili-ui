<template>
  <div class="demo-stack">
    <div v-for="item in demos" :key="item.label" class="demo-row">
      <span class="demo-label">{{ item.label }}</span>
      <PlBreadcrumb :variant="item.variant" :separator="item.separator">
        <PlBreadcrumbItem href="#a" @click.prevent>
          工作台
        </PlBreadcrumbItem>
        <PlBreadcrumbItem href="#b" @click.prevent>
          项目列表
        </PlBreadcrumbItem>
        <PlBreadcrumbItem href="#c" current @click.prevent>
          PeiliUI 组件库
        </PlBreadcrumbItem>
      </PlBreadcrumb>
    </div>

    <div class="demo-row">
      <span class="demo-label">尺寸对比（xs / small / default / large）</span>
      <div class="demo-sizes">
        <PlBreadcrumb v-for="size in sizes" :key="size" :size="size" separator="chevron">
          <PlBreadcrumbItem href="#a" @click.prevent>
            尺寸 {{ size }}
          </PlBreadcrumbItem>
          <PlBreadcrumbItem href="#b" @click.prevent>
            上级分类
          </PlBreadcrumbItem>
          <PlBreadcrumbItem current>
            当前页面
          </PlBreadcrumbItem>
        </PlBreadcrumb>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  PlBreadcrumb,
  PlBreadcrumbItem,
  type BreadcrumbSize,
  type BreadcrumbVariant,
} from 'peili-ui';

const demos: Array<{ label: string; variant: BreadcrumbVariant; separator: string }> = [
  { label: 'default + 斜杠分隔符', variant: 'default', separator: '/' },
  { label: 'ghost + 尖括号图标', variant: 'ghost', separator: 'chevron' },
  { label: 'pills + › 分隔符', variant: 'pills', separator: '›' },
  { label: 'bar 分段条容器', variant: 'bar', separator: 'chevron' },
];

const sizes: BreadcrumbSize[] = ['xs', 'small', 'default', 'large'];
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-sizes {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
