<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlCard, PlTag } from 'peili-ui';

const message = ref('');
</script>

<template>
  <div class="card-basic-wrap">
    <PlCard title="发布计划 v0.4" subtitle="预计于本周五完成组件库构建" divided>
      <template #extra>
        <PlTag variant="success" size="small" round>
          已就绪
        </PlTag>
      </template>
      <p class="card-copy">
        本周期新增 Badge、Tag、Separator、Card、Avatar 与 Empty 六个展示原子组件，统一采用语义
        Design Token，支持明暗主题与局部换肤。
      </p>
      <template #footer>
        <PlButton size="small" @click="message = '已查看发布清单。'">
          查看清单
        </PlButton>
        <PlButton size="small" variant="outline" @click="message = '已复制版本说明。'">
          复制说明
        </PlButton>
      </template>
    </PlCard>
    <span v-if="message" class="card-hint">{{ message }}</span>
  </div>
</template>

<style scoped>
.card-basic-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-inline-size: 480px;
}

.card-copy {
  margin: 0;
  color: rgb(var(--pl-muted-foreground));
}

.card-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
