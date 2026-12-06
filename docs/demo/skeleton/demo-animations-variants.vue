<script setup lang="ts">
import { PlSkeleton } from 'peili-ui';
</script>

<template>
  <div class="skeleton-style-grid">
    <div class="skeleton-style-block">
      <p class="skeleton-style-label">
        波纹流光（wave，默认）
      </p>
      <PlSkeleton animation="wave" :rows="2" />
    </div>

    <div class="skeleton-style-block">
      <p class="skeleton-style-label">
        柔和呼吸（pulse）+ 胶囊圆角
      </p>
      <PlSkeleton animation="pulse" round :rows="2" />
    </div>

    <div class="skeleton-style-block">
      <p class="skeleton-style-label">
        静态无动画（none）+ 次要对比度
      </p>
      <PlSkeleton animation="none" variant="secondary" :rows="2" />
    </div>

    <div class="skeleton-style-block">
      <p class="skeleton-style-label">
        卡片容器（card）+ 小尺寸
      </p>
      <PlSkeleton variant="card" size="small" avatar avatar-shape="square" :rows="2" />
    </div>
  </div>
</template>

<style scoped>
.skeleton-style-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.skeleton-style-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-style-label {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: rgb(var(--pl-muted-foreground));
}
</style>
