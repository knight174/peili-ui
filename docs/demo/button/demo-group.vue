<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlButtonGroup } from 'peili-ui';

const activeView = ref<'list' | 'grid' | 'kanban'>('list');
</script>

<template>
  <div class="demo-group">
    <div class="row">
      <PlButtonGroup variant="outline" aria-label="视图切换">
        <PlButton
          :variant="activeView === 'list' ? 'default' : undefined"
          @click="activeView = 'list'"
        >
          列表
        </PlButton>
        <PlButton
          :variant="activeView === 'grid' ? 'default' : undefined"
          @click="activeView = 'grid'"
        >
          网格
        </PlButton>
        <PlButton
          :variant="activeView === 'kanban' ? 'default' : undefined"
          @click="activeView = 'kanban'"
        >
          看板
        </PlButton>
      </PlButtonGroup>

      <PlButtonGroup size="small" aria-label="主操作组">
        <PlButton>上一页</PlButton>
        <PlButton>下一页</PlButton>
      </PlButtonGroup>
    </div>

    <div class="row">
      <PlButtonGroup variant="outline" aria-label="编辑与删除">
        <PlButton>编辑</PlButton>
        <PlButton>复制</PlButton>
        <PlButton variant="destructive">
          删除
        </PlButton>
      </PlButtonGroup>

      <PlButtonGroup variant="outline" aria-label="删除与取消">
        <PlButton variant="destructive">
          确认删除
        </PlButton>
        <PlButton>取消</PlButton>
      </PlButtonGroup>
    </div>

    <div class="row">
      <PlButtonGroup orientation="vertical" variant="outline" aria-label="缩放控制">
        <PlButton size="small">
          放大
        </PlButton>
        <PlButton size="small">
          重置
        </PlButton>
        <PlButton size="small">
          缩小
        </PlButton>
      </PlButtonGroup>
    </div>

    <p class="status">
      当前视图：{{ activeView }}
    </p>
  </div>
</template>

<style scoped>
.demo-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

.status {
  margin: 0;
  font-size: 0.875rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
