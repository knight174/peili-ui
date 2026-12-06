<script setup lang="ts">
import { computed, ref } from 'vue';
import { PlButton, PlDropdown, type DropdownOptionItem } from 'peili-ui';

const showSidebar = ref(true);
const showStatusBar = ref(false);
const density = ref<'comfortable' | 'compact'>('comfortable');

const options = computed<DropdownOptionItem[]>(() => [
  {
    label: '界面元素（复选）',
    options: [
      {
        label: '显示侧边栏',
        value: 'toggle-sidebar',
        type: 'checkbox',
        checked: showSidebar.value,
        keepOpen: true,
      },
      {
        label: '显示状态栏',
        value: 'toggle-status',
        type: 'checkbox',
        checked: showStatusBar.value,
        keepOpen: true,
      },
    ],
  },
  {
    label: '列表密度（单选）',
    divided: true,
    options: [
      {
        label: '宽松',
        value: 'density:comfortable',
        type: 'radio',
        checked: density.value === 'comfortable',
        description: '默认行高，阅读更舒适',
      },
      {
        label: '紧凑',
        value: 'density:compact',
        type: 'radio',
        checked: density.value === 'compact',
        description: '同屏展示更多条目',
      },
    ],
  },
  {
    label: '帮助与文档（链接项）',
    divided: true,
    options: [
      {
        label: '新窗口查看仓库',
        value: 'repo',
        icon: 'external-link',
        href: 'https://github.com/Knight174/peili-ui',
        target: '_blank',
      },
    ],
  },
]);

function onCommand(value: string | number) {
  if (value === 'toggle-sidebar') {
    showSidebar.value = !showSidebar.value;
  } else if (value === 'toggle-status') {
    showStatusBar.value = !showStatusBar.value;
  } else if (value === 'density:comfortable') {
    density.value = 'comfortable';
  } else if (value === 'density:compact') {
    density.value = 'compact';
  }
}
</script>

<template>
  <div class="demo-row">
    <PlDropdown :options="options" :width="230" @command="onCommand">
      <PlButton variant="secondary">
        视图选项
      </PlButton>
    </PlDropdown>
    <span class="demo-hint">
      侧边栏：{{ showSidebar ? '开' : '关' }} · 状态栏：{{ showStatusBar ? '开' : '关' }} · 密度：{{ density }}
    </span>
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
