<template>
  <div class="demo-dynamic">
    <PlTabs
      v-model="active"
      variant="card"
      closable
      addable
      :before-leave="beforeLeave"
      @tab-add="handleAdd"
      @tab-remove="handleRemove"
    >
      <template #suffix>
        <PlButton size="xs" variant="ghost" @click="blockSwitch = !blockSwitch">
          {{ blockSwitch ? '已拦截切换（点击恢复）' : '模拟切换守卫' }}
        </PlButton>
      </template>

      <PlTabPane
        v-for="item in panes"
        :key="item.name"
        :name="item.name"
        :label="item.label"
        :closable="panes.length > 1"
      >
        <p class="demo-text">
          {{ item.content }}
        </p>
      </PlTabPane>
    </PlTabs>
    <p v-if="notice" class="demo-notice">
      {{ notice }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlTabs, PlTabPane, type TabKey } from 'peili-ui';

let counter = 3;
const panes = ref([
  { name: 'tab-1', label: '首页文档', content: '首页文档内容区，可点击 + 新增标签页。' },
  { name: 'tab-2', label: '接口调试', content: '接口调试面板内容区。' },
  { name: 'tab-3', label: '构建日志', content: '实时构建输出记录。' },
]);
const active = ref<TabKey>('tab-1');
const blockSwitch = ref(false);
const notice = ref('');

function beforeLeave(nextName: TabKey) {
  if (blockSwitch.value) {
    notice.value = `已通过 beforeLeave 拦截向「${nextName}」的切换。`;
    return false;
  }
  notice.value = '';
  return true;
}

function handleAdd() {
  counter += 1;
  const name = `tab-${counter}`;
  panes.value.push({
    name,
    label: `新建标签 ${counter}`,
    content: `这是动态新增的第 ${counter} 个标签面板。`,
  });
  active.value = name;
}

function handleRemove(targetName: TabKey) {
  const idx = panes.value.findIndex((item) => item.name === targetName);
  if (idx < 0 || panes.value.length <= 1) {
    return;
  }
  panes.value.splice(idx, 1);
  if (active.value === targetName) {
    const nextPane = panes.value[idx] ?? panes.value[idx - 1];
    active.value = nextPane.name;
  }
}
</script>

<style scoped>
.demo-dynamic {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.demo-text {
  margin: 0;
  font-size: 14px;
  color: rgb(var(--pl-foreground));
}

.demo-notice {
  margin: 0;
  font-size: 13px;
  color: rgb(var(--pl-destructive));
}
</style>
