<template>
  <div class="demo-stack">
    <PlTabs v-model="active" @change="onChange">
      <PlTabPane name="overview" label="概览">
        <p class="demo-pane-text">
          支持鼠标点击及键盘方向键（← / → / Home / End）切换面板，默认随焦点自动激活。
        </p>
      </PlTabPane>
      <PlTabPane name="specs" label="规格参数">
        <p class="demo-pane-text">
          所有颜色与间距均由语义 Design Token 驱动，自动适配明暗主题。
        </p>
      </PlTabPane>
      <PlTabPane name="reviews" label="使用反馈">
        <p class="demo-pane-text">
          未激活面板默认启用页内查找支持，使用浏览器查找（Cmd/Ctrl + F）时可自动展开对应标签。
        </p>
      </PlTabPane>
      <PlTabPane name="archived" label="已归档" disabled>
        <p class="demo-pane-text">
          禁用面板会在键盘方向键导航中被自动跳过。
        </p>
      </PlTabPane>
    </PlTabs>
    <p class="demo-status">
      当前激活：{{ active }}（最近一次切换事件：{{ lastChanged }}）
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlTabs, PlTabPane, type TabKey } from 'peili-ui';

const active = ref<TabKey>('overview');
const lastChanged = ref('未触发');

function onChange(name: TabKey) {
  lastChanged.value = String(name);
}
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-pane-text {
  margin: 0;
  color: rgb(var(--pl-foreground));
  font-size: 14px;
}

.demo-status {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
