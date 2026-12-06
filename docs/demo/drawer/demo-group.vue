<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDrawer, PlDrawerGroup } from 'peili-ui';

const firstVisible = ref(false);
const secondVisible = ref(false);
const inspectorVisible = ref(false);
</script>

<template>
  <div class="demo-row">
    <PlDrawerGroup direction="rtl" size="small" exclusive>
      <PlButton variant="outline" @click="firstVisible = true">
        打开抽屉 A
      </PlButton>
      <PlButton variant="outline" @click="secondVisible = true">
        打开抽屉 B（覆盖方向与变体）
      </PlButton>

      <PlDrawer v-model="firstVisible" title="抽屉 A">
        <p class="demo-text">
          继承自 PlDrawerGroup 的 direction="rtl"、size="small" 与 exclusive 互斥配置。切换至抽屉 B 时会自动收起本抽屉。
        </p>
        <template #footer="{ close }">
          <PlButton variant="secondary" size="small" @click="close">
            关闭
          </PlButton>
          <PlButton size="small" @click="secondVisible = true">
            切换到抽屉 B
          </PlButton>
        </template>
      </PlDrawer>

      <PlDrawer
        v-model="secondVisible"
        title="抽屉 B"
        direction="ltr"
        variant="primary"
      >
        <p class="demo-text">
          子抽屉显式设置 direction="ltr" 与 variant="primary" 时优先于组配置生效。
        </p>
        <template #footer="{ close }">
          <PlButton variant="secondary" size="small" @click="firstVisible = true">
            返回抽屉 A
          </PlButton>
          <PlButton size="small" @click="close">
            完成
          </PlButton>
        </template>
      </PlDrawer>
    </PlDrawerGroup>

    <PlButton variant="secondary" @click="inspectorVisible = !inspectorVisible">
      {{ inspectorVisible ? '关闭非模态检查器' : '打开非模态检查器' }}
    </PlButton>

    <PlDrawer
      v-model="inspectorVisible"
      title="属性检查器"
      description="modal=false 时不遮挡背景且不锁定页面滚动。"
      :modal="false"
      size="xs"
    >
      <p class="demo-text">
        打开期间仍可自由滚动或操作页面主区域，适合实时调试与属性查看场景。
      </p>
    </PlDrawer>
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
</style>
