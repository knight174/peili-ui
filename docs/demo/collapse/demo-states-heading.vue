<template>
  <div class="demo-stack">
    <PlCollapse default-value="faq-1" heading-as="h3" aria-label="常见问题">
      <PlCollapseItem name="faq-1" title="如何保留每一项的语义标题层级？">
        <template #extra>
          <PlTag size="xs" variant="info">
            FAQ
          </PlTag>
        </template>
        设置 <code>heading-as="h3"</code> 后，每一项会渲染为标题包裹原生
        <code>&lt;button&gt;</code>，避免将标题嵌套在 <code>&lt;summary&gt;</code>
        内部导致读屏丢失标题大纲。
      </PlCollapseItem>
      <PlCollapseItem name="faq-2" title="禁用项示例" disabled>
        禁用的折叠项不可展开或收起。
      </PlCollapseItem>
      <PlCollapseItem name="faq-3" title="加载中示例" :loading="loadingItem">
        <template #extra>
          <PlButton size="xs" variant="ghost" @click="loadingItem = !loadingItem">
            {{ loadingItem ? '结束加载' : '模拟加载' }}
          </PlButton>
        </template>
        加载中会展示旋转指示器并阻止切换，同时保持头部附加按钮可独立点击。
      </PlCollapseItem>
    </PlCollapse>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlCollapse, PlCollapseItem, PlTag } from 'peili-ui';

const loadingItem = ref(true);
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
