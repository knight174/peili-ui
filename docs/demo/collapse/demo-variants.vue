<template>
  <div class="demo-grid">
    <div v-for="variant in variants" :key="variant" class="demo-block">
      <span class="demo-label">variant="{{ variant }}"</span>
      <PlCollapse :default-value="['1']" :variant="variant" size="small" icon-position="end">
        <PlCollapseItem name="1" title="面板标题一">
          支持 <code>default</code>、<code>card</code>、<code>ghost</code> 与
          <code>filled</code> 四种外观，以及 <code>start</code> / <code>end</code> 箭头方位。
        </PlCollapseItem>
        <PlCollapseItem name="2" title="面板标题二">
          展开与收起动画自动响应系统的减弱动态效果偏好。
        </PlCollapseItem>
      </PlCollapse>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PlCollapse, PlCollapseItem, type CollapseVariant } from 'peili-ui';

const variants: CollapseVariant[] = ['default', 'card', 'ghost', 'filled'];
</script>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.demo-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
