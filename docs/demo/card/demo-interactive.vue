<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlCard, PlCardGroup, PlTag } from 'peili-ui';

const activePlan = ref<'starter' | 'pro'>('pro');
const actionLog = ref('');
</script>

<template>
  <div class="card-interactive-stack">
    <PlCardGroup :columns="2" align-rows>
      <PlCard
        clickable
        :selected="activePlan === 'starter'"
        title="基础版"
        subtitle="适合个人项目与快速原型"
        @click="activePlan = 'starter'"
      >
        包含核心组件与默认明暗主题配置。
      </PlCard>
      <PlCard
        clickable
        :selected="activePlan === 'pro'"
        title="专业版"
        subtitle="适合多团队设计系统"
        @click="activePlan = 'pro'"
      >
        支持多品牌语义 Token 与独立局部换肤。
      </PlCard>
    </PlCardGroup>

    <PlCard
      href="#api"
      title="带独立操作的整卡链接"
      subtitle="标题延展链接（Stretched Link）模式"
      shadow="hover"
    >
      <template #extra>
        <PlTag variant="info" size="small">
          文档
        </PlTag>
      </template>
      点击卡片空白区域可跳转至下方 API 章节，同时底部按钮仍可独立响应操作。
      <template #footer>
        <PlButton size="small" variant="outline" @click="actionLog = '已触发独立收藏按钮。'">
          独立收藏
        </PlButton>
      </template>
    </PlCard>

    <span class="card-interactive-hint">
      当前选中方案：{{ activePlan === 'pro' ? '专业版' : '基础版' }}
      <template v-if="actionLog"> · {{ actionLog }}</template>
    </span>
  </div>
</template>

<style scoped>
.card-interactive-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.card-interactive-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
