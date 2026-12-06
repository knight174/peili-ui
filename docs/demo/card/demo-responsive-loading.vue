<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlCard } from 'peili-ui';

const loading = ref(false);
const compactWidth = ref(false);
</script>

<template>
  <div class="card-layout-stack">
    <div class="card-layout-toolbar">
      <PlButton size="small" variant="outline" @click="compactWidth = !compactWidth">
        {{ compactWidth ? '切换为宽容器（横排）' : '切换为窄容器（竖排）' }}
      </PlButton>
      <PlButton size="small" variant="secondary" @click="loading = !loading">
        {{ loading ? '结束加载' : '切换加载态' }}
      </PlButton>
    </div>

    <div :style="{ maxInlineSize: compactWidth ? '320px' : '640px' }">
      <PlCard
        layout="responsive"
        :loading="loading"
        title="自适应媒体卡片"
        subtitle="基于容器查询而非视口宽度自动切换布局"
      >
        <template #cover>
          <div class="card-cover-placeholder" aria-hidden="true">
            COVER
          </div>
        </template>
        当卡片自身宽度达到 480px 时自动转为左右分栏；容器收窄时回落为上下堆叠。
      </PlCard>
    </div>
  </div>
</template>

<style scoped>
.card-layout-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-layout-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.card-cover-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  min-block-size: 132px;
  block-size: 100%;
  background: linear-gradient(
    135deg,
    rgba(var(--pl-primary), 0.18),
    rgba(var(--pl-info), 0.18)
  );
  color: rgb(var(--pl-primary));
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
}
</style>
