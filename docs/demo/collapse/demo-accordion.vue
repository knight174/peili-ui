<template>
  <div class="demo-stack">
    <PlAccordion v-model="activeKey" accordion :collapsible="collapsible" variant="card">
      <PlAccordionItem name="basic" title="基础版方案">
        适合个人项目与原型验证，包含全部核心组件与默认明暗主题。
      </PlAccordionItem>
      <PlAccordionItem name="team" title="团队版方案">
        支持多品牌主题预设、定制化组件变量与统一设计规范同步。
      </PlAccordionItem>
      <PlAccordionItem name="enterprise" title="企业版方案">
        提供私有化部署支持、无障碍合规审计与专属技术响应。
      </PlAccordionItem>
    </PlAccordion>

    <div class="demo-footer">
      <PlButton size="xs" variant="outline" @click="collapsible = !collapsible">
        {{ collapsible ? '允许全部收起（点击切换为始终保留一项展开）' : '始终保留一项展开（点击允许全部收起）' }}
      </PlButton>
      <span class="demo-status">当前选中：{{ activeKey ?? '无' }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlAccordion, PlAccordionItem, PlButton, type CollapseValue } from 'peili-ui';

const activeKey = ref<CollapseValue>('basic');
const collapsible = ref(true);
</script>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-status {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
