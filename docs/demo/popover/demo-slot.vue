<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlPopover } from 'peili-ui';

const status = ref('等待操作');
</script>

<template>
  <div class="demo-row">
    <PlPopover title="确认删除" trigger="click" placement="bottom-start" :width="260">
      <PlButton variant="destructive">
        删除记录
      </PlButton>
      <template #content>
        <div class="confirm-body">
          <p class="confirm-text">
            删除后无法恢复，是否继续？
          </p>
          <div class="confirm-actions">
            <PlButton variant="secondary" @click="status = '已取消'">
              取消
            </PlButton>
            <PlButton variant="destructive" @click="status = '已确认删除'">
              确认
            </PlButton>
          </div>
        </div>
      </template>
    </PlPopover>
    <span class="demo-hint">状态：{{ status }}</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.confirm-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.confirm-text {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.confirm-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
