<script setup lang="ts">
import { PlAlert, PlAlertGroup } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      variant="primary"
      appearance="outline"
      href="https://github.com/Knight174/peili-ui"
      target="_blank"
      title="PeiliUI v0.0.4 更新日志"
      description="传入 href 时自动渲染为 <a>，设置 _blank 时自动补齐 noopener noreferrer。"
    />

    <PlAlert
      as-child
      variant="success"
      appearance="accent"
    >
      <aside class="demo-custom-aside">
        <strong>asChild 自定义元素</strong>：样式类、语义 token 与无障碍属性已直接合并到该 <code>&lt;aside&gt;</code> 元素。
      </aside>
    </PlAlert>

    <PlAlertGroup
      variant="warning"
      appearance="accent"
      size="small"
      closable
      :gap="8"
    >
      <PlAlert
        title="组级默认继承（warning + accent + small + closable）"
        description="由 PlAlertGroup 统一控制外观与间距。"
      />
      <PlAlert
        variant="info"
        appearance="soft"
        :closable="false"
        title="子项局部覆盖（info + soft + 不可关闭）"
        description="显式传参时优先使用子组件自身属性。"
      />
    </PlAlertGroup>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-custom-aside {
  font-size: 0.875rem;
}
</style>
