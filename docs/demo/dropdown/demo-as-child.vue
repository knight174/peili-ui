<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlButtonGroup, PlDropdown, PlIcon, type DropdownOption } from 'peili-ui';

const message = ref('等待发布操作');

const options: DropdownOption[] = [
  { label: '保存为草稿', value: 'draft', icon: 'edit' },
  { label: '定时发布', value: 'schedule', icon: 'clock' },
  { label: '仅自己可见', value: 'private', icon: 'eye' },
];
</script>

<template>
  <div class="demo-row">
    <PlButtonGroup>
      <PlButton @click="message = '立即发布'">
        立即发布
      </PlButton>
      <PlDropdown
        as-child
        placement="bottom-end"
        :options="options"
        @command="(val) => { message = `选择方式：${val}`; }"
      >
        <PlButton icon aria-label="更多发布方式">
          <PlIcon name="chevron-down" :size="14" />
        </PlButton>
      </PlDropdown>
    </PlButtonGroup>

    <span class="demo-hint">{{ message }}</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-hint {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}
</style>
