<template>
  <div class="demo-stack">
    <div class="demo-actions">
      <PlButton size="small" variant="outline" @click="collapseRef?.expandAll()">
        展开全部
      </PlButton>
      <PlButton size="small" variant="outline" @click="collapseRef?.collapseAll()">
        收起全部
      </PlButton>
    </div>

    <PlCollapse ref="collapseRef" v-model="openKeys">
      <PlCollapseItem name="design" title="设计原则">
        所有交互控件遵循统一的语义变量、尺寸标尺与键盘可操作规范，确保跨页面视觉与行为一致。
      </PlCollapseItem>
      <PlCollapseItem name="a11y" title="无障碍体验">
        默认基于原生 <code>&lt;details&gt;</code> 与 <code>&lt;summary&gt;</code> 构建，天然支持键盘展开与浏览器页内查找。
      </PlCollapseItem>
      <PlCollapseItem name="theme" title="主题与局部换肤">
        可通过 <code>ConfigProvider</code> 对单个区块覆盖语义变量，无需修改组件源码。
      </PlCollapseItem>
    </PlCollapse>

    <p class="demo-status">
      当前展开项：{{ JSON.stringify(openKeys) }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlCollapse, PlCollapseItem, type CollapseExpose, type CollapseValue } from 'peili-ui';

const collapseRef = ref<CollapseExpose>();
const openKeys = ref<CollapseValue>(['design']);
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-actions {
  display: flex;
  gap: 8px;
}

.demo-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
