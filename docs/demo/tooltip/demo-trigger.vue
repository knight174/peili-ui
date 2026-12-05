<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlTooltip } from 'peili-ui';

const manualVisible = ref(false);
const lastStatus = ref('未触发');

function onVisibleChange(visible: boolean) {
  lastStatus.value = visible ? '提示已展开' : '提示已收起';
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <PlTooltip
        content="点击图标按钮可切换展示详细帮助说明，并同步 aria-expanded 状态。"
        trigger="click"
        variant="outline"
        @visible-change="onVisibleChange"
      >
        <PlButton
          variant="outline"
          size="small"
          icon
          aria-label="查看字段填写说明"
        >
          ?
        </PlButton>
      </PlTooltip>

      <PlTooltip
        v-model:visible="manualVisible"
        content="由外部按钮控制的手动提示"
        trigger="manual"
        placement="right"
      >
        <PlButton variant="secondary" @click="manualVisible = !manualVisible">
          {{ manualVisible ? '点击隐藏受控提示' : '点击显示受控提示' }}
        </PlButton>
      </PlTooltip>
    </div>

    <div class="demo-status">
      点击触发状态：{{ lastStatus }}
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.demo-status {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
