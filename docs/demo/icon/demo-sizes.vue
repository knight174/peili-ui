<script setup lang="ts">
import { PlIcon } from 'peili-ui';
</script>

<template>
  <div class="demo-sizes">
    <div class="row">
      <span class="row-label">预设尺寸：</span>
      <span class="chip"><PlIcon name="search" size="xs" /> xs</span>
      <span class="chip"><PlIcon name="search" size="small" /> small</span>
      <span class="chip"><PlIcon name="search" size="default" /> default</span>
      <span class="chip"><PlIcon name="search" size="large" /> large</span>
      <span class="chip"><PlIcon name="search" size="xl" /> xl</span>
      <span class="chip"><PlIcon name="search" :size="30" /> 30px</span>
      <span class="chip"><PlIcon name="search" size="2.25rem" /> 2.25rem</span>
    </div>
    <div class="row">
      <span class="row-label">描边宽度：</span>
      <span class="chip"><PlIcon name="bell" size="xl" :stroke-width="1.25" /> 1.25</span>
      <span class="chip"><PlIcon name="bell" size="xl" :stroke-width="1.75" /> 1.75</span>
      <span class="chip"><PlIcon name="bell" size="xl" :stroke-width="2.5" /> 2.5</span>
    </div>
  </div>
</template>

<style scoped>
.demo-sizes {
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: rgb(var(--pl-foreground));
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.row-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.chip {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 4px 10px;
  font-size: 13px;
  background-color: rgb(var(--pl-card));
  border: 1px solid rgb(var(--pl-border));
  border-radius: var(--pl-radius-sm, 6px);
}
</style>
