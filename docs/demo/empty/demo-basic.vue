<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlEmpty } from 'peili-ui';

const tip = ref('');

function onCreate() {
  tip.value = '已触发新建项目操作。';
}
</script>

<template>
  <div class="empty-basic-wrap">
    <PlEmpty title="暂无项目记录" description="当前工作空间尚未创建任何项目，立即新建一个以开始协作。">
      <PlButton variant="default" size="small" @click="onCreate">
        新建项目
      </PlButton>
      <template #extra>
        <PlButton variant="outline" size="small" @click="tip = '已打开模板导入面板。'">
          从模板导入
        </PlButton>
      </template>
    </PlEmpty>
    <p v-if="tip" class="empty-basic-tip">
      {{ tip }}
    </p>
  </div>
</template>

<style scoped>
.empty-basic-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.empty-basic-tip {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
