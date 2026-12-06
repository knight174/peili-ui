<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlSkeleton, PlSkeletonItem } from 'peili-ui';

const loading = ref(true);

const cards = [
  { title: '组件库构建提速方案', desc: '梳理 Monorepo 依赖拓扑与增量构建缓存策略。', tag: '工程化' },
  { title: '暗色模式对比度规范', desc: '基于语义色变量校核文本与非文本元素对比度。', tag: '设计系统' },
];
</script>

<template>
  <div class="skeleton-tpl-wrap">
    <div class="skeleton-tpl-toolbar">
      <PlButton variant="outline" size="small" @click="loading = !loading">
        {{ loading ? '加载完成' : '展示卡片骨架' }}
      </PlButton>
    </div>

    <PlSkeleton :loading="loading" :count="2" animation="wave">
      <template #template>
        <div class="skeleton-tpl-card">
          <PlSkeletonItem variant="image" aspect-ratio="16 / 9" />
          <div class="skeleton-tpl-card-body">
            <PlSkeletonItem variant="title" width="55%" />
            <PlSkeletonItem variant="text" />
            <PlSkeletonItem variant="caption" width="40%" />
            <div class="skeleton-tpl-card-footer">
              <PlSkeletonItem variant="button" width="72px" />
              <PlSkeletonItem variant="circle" width="28px" height="28px" />
            </div>
          </div>
        </div>
      </template>

      <div class="skeleton-tpl-real-list">
        <article v-for="item in cards" :key="item.title" class="skeleton-tpl-card">
          <div class="skeleton-tpl-banner">
            {{ item.tag }}
          </div>
          <div class="skeleton-tpl-card-body">
            <h4 class="skeleton-tpl-title">
              {{ item.title }}
            </h4>
            <p class="skeleton-tpl-desc">
              {{ item.desc }}
            </p>
          </div>
        </article>
      </div>
    </PlSkeleton>
  </div>
</template>

<style scoped>
.skeleton-tpl-wrap {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skeleton-tpl-toolbar {
  display: flex;
  gap: 8px;
}

.skeleton-tpl-real-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-tpl-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border) / 0.5);
  border-radius: var(--pl-radius-md);
}

.skeleton-tpl-card-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-tpl-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
}

.skeleton-tpl-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 112px;
  font-size: 14px;
  font-weight: 600;
  color: rgb(var(--pl-accent-foreground));
  background-color: rgb(var(--pl-accent));
  border-radius: var(--pl-radius-sm);
}

.skeleton-tpl-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: rgb(var(--pl-foreground));
}

.skeleton-tpl-desc {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
