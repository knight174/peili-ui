<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog, PlDialogGroup } from 'peili-ui';

const firstVisible = ref(false);
const secondVisible = ref(false);
const nonModalVisible = ref(false);
</script>

<template>
  <div class="demo-row">
    <PlDialogGroup size="small" divider exclusive>
      <PlButton variant="outline" @click="firstVisible = true">
        打开组内弹窗 A
      </PlButton>
      <PlButton variant="outline" @click="secondVisible = true">
        打开组内弹窗 B（覆盖变体）
      </PlButton>

      <PlDialog v-model="firstVisible" title="组内弹窗 A">
        <p class="demo-text">
          继承自 PlDialogGroup 的 small 尺寸、分割线与 exclusive 互斥配置。点击下方按钮切换至弹窗 B 时会自动关闭本弹窗。
        </p>
        <template #footer="{ close }">
          <PlButton variant="secondary" size="small" @click="close">
            关闭
          </PlButton>
          <PlButton size="small" @click="secondVisible = true">
            切换到弹窗 B
          </PlButton>
        </template>
      </PlDialog>

      <PlDialog v-model="secondVisible" title="组内弹窗 B" variant="primary">
        <p class="demo-text">
          子对话框显式设置 variant="primary" 时优先于组配置生效。
        </p>
        <template #footer="{ close }">
          <PlButton variant="secondary" size="small" @click="firstVisible = true">
            返回弹窗 A
          </PlButton>
          <PlButton size="small" @click="close">
            完成
          </PlButton>
        </template>
      </PlDialog>
    </PlDialogGroup>

    <PlButton variant="secondary" @click="nonModalVisible = !nonModalVisible">
      {{ nonModalVisible ? '关闭非模态面板' : '打开非模态面板' }}
    </PlButton>

    <PlDialog
      v-model="nonModalVisible"
      title="非模态提示面板"
      description="modal=false 时不遮挡背景且不锁定页面滚动。"
      :modal="false"
      :align-center="false"
      top="84px"
      size="xs"
    >
      <p class="demo-text">
        打开期间仍可继续滚动或操作页面其他区域，也可点击右上角关闭按钮随时收起。
      </p>
    </PlDialog>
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
