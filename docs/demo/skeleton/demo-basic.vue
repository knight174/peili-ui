<script setup lang="ts">
import { ref } from 'vue';
import { PlAvatar, PlButton, PlSkeleton } from 'peili-ui';

const loading = ref(true);
</script>

<template>
  <div class="skeleton-basic-wrap">
    <div class="skeleton-basic-toolbar">
      <PlButton variant="outline" size="small" @click="loading = !loading">
        {{ loading ? '切换为已加载内容' : '重新展示骨架屏' }}
      </PlButton>
    </div>

    <PlSkeleton :loading="loading" avatar :rows="3">
      <div class="skeleton-real-article">
        <PlAvatar name="林清越" variant="primary" />
        <div class="skeleton-real-body">
          <h4 class="skeleton-real-title">
            设计系统视觉 token 升级指南
          </h4>
          <p class="skeleton-real-text">
            通过语义色与组件级变量分层管理，可以在不改动业务组件结构的前提下完成明暗主题切换与局部换肤。
          </p>
        </div>
      </div>
    </PlSkeleton>
  </div>
</template>

<style scoped>
.skeleton-basic-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skeleton-basic-toolbar {
  display: flex;
  gap: 8px;
}

.skeleton-real-article {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.skeleton-real-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.skeleton-real-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: rgb(var(--pl-foreground));
}

.skeleton-real-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: rgb(var(--pl-muted-foreground));
}
</style>
