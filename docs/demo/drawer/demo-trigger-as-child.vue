<script setup lang="ts">
import { PlButton, PlButtonGroup, PlDrawer, PlIcon } from 'peili-ui';
</script>

<template>
  <div class="demo-row">
    <PlButtonGroup variant="outline" aria-label="工作区快捷抽屉">
      <PlDrawer
        as="nav"
        direction="ltr"
        title="站点导航"
        description="通过 #trigger 与 as-child 无包裹透传触发按钮。"
        size="xs"
        as-child
      >
        <template #trigger>
          <PlButton icon aria-label="打开导航抽屉">
            <PlIcon name="menu" :size="16" />
          </PlButton>
        </template>
        <ul class="nav-list">
          <li>概览仪表盘</li>
          <li>构建与发布</li>
          <li>环境变量</li>
          <li>成员权限</li>
        </ul>
      </PlDrawer>

      <PlDrawer
        title="操作日志"
        size="small"
        as-child
      >
        <template #trigger>
          <PlButton>查看日志</PlButton>
        </template>
        <p class="demo-text">
          非受控模式下无需维护额外 boolean 状态，触发元素自动同步 aria-haspopup、aria-expanded 与 aria-controls。
        </p>
        <template #footer="{ close }">
          <PlButton size="small" @click="close">
            知道了
          </PlButton>
        </template>
      </PlDrawer>

      <PlDrawer
        title="系统审计"
        disabled
        as-child
      >
        <template #trigger>
          <PlButton disabled>
            审计（禁用）
          </PlButton>
        </template>
        <p class="demo-text">
          禁用状态下点击触发器不会打开抽屉。
        </p>
      </PlDrawer>
    </PlButtonGroup>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-text {
  margin: 0;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0;
  margin: 0;
  list-style: none;
  color: rgb(var(--pl-foreground));
}
</style>
