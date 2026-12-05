<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOption, type SelectValue } from 'peili-ui';

const env = ref<SelectValue>('prod');

const options: SelectOption[] = [
  { label: '生产环境', value: 'prod', description: '对外线上集群 · us-east-1' },
  { label: '预发环境', value: 'staging', description: '发布前灰度验证 · ap-east-1' },
  { label: '开发环境', value: 'dev', description: '内部联调测试 · cn-shanghai' },
];
</script>

<template>
  <div class="demo-box">
    <PlSelect v-model="env" :options="options" placeholder="请选择部署环境">
      <template #prefix>
        <span class="env-prefix">ENV</span>
      </template>

      <template #label="{ option }">
        <span class="env-label">
          <span class="env-dot" :class="`env-dot--${option.value}`" />
          {{ option.label }}
        </span>
      </template>

      <template #header>
        <span class="dropdown-meta">选择目标部署环境</span>
      </template>

      <template #option="{ option }">
        <div class="custom-option">
          <div class="custom-option__title">
            <span class="env-dot" :class="`env-dot--${option.value}`" />
            <span>{{ option.label }}</span>
          </div>
          <span v-if="option.description" class="custom-option__desc">
            {{ option.description }}
          </span>
        </div>
      </template>

      <template #footer>
        <span class="dropdown-meta">共 {{ options.length }} 个可用环境</span>
      </template>
    </PlSelect>
  </div>
</template>

<style scoped>
.demo-box {
  max-width: 320px;
}

.env-prefix {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgb(var(--pl-muted-foreground));
}

.env-label {
  display: inline-flex;
  gap: 6px;
  align-items: center;
}

.env-dot {
  display: inline-block;
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: rgb(var(--pl-primary));
}

.env-dot--prod {
  background-color: rgb(var(--pl-success));
}

.env-dot--staging {
  background-color: rgb(var(--pl-warning));
}

.env-dot--dev {
  background-color: rgb(var(--pl-info));
}

.custom-option {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-block: 4px;
}

.custom-option__title {
  display: inline-flex;
  gap: 6px;
  align-items: center;
}

.custom-option__desc {
  font-size: 0.75rem;
  color: rgb(var(--pl-muted-foreground));
}

.dropdown-meta {
  font-size: 0.75rem;
  color: rgb(var(--pl-muted-foreground));
}
</style>
