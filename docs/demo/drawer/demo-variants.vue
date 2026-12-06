<script setup lang="ts">
import { ref } from 'vue';
import {
  PlButton,
  PlDrawer,
  PlIcon,
  type DrawerRole,
  type DrawerVariant,
} from 'peili-ui';

interface VariantItem {
  variant: DrawerVariant;
  label: string;
  title: string;
  description: string;
  body: string;
  icon: string;
  role?: DrawerRole;
}

const items: VariantItem[] = [
  {
    variant: 'default',
    label: 'Default',
    title: '默认抽屉',
    description: '标准卡片表面与描边，适合通用详情预览与配置面板。',
    body: '默认变体消费语义卡片变量，自动适配明暗主题与局部 ConfigProvider 覆盖。',
    icon: 'info',
  },
  {
    variant: 'secondary',
    label: 'Secondary',
    title: '次要表面',
    description: '柔和次要背景色，适合辅助目录或只读信息展示。',
    body: '适合与主画布形成柔和层级的侧边导航或筛选器抽屉。',
    icon: 'info',
  },
  {
    variant: 'primary',
    label: 'Primary',
    title: '主流程配置',
    description: '突出品牌主色边线与图标强调。',
    body: '用于引导用户完成关键工作流或重要参数设置。',
    icon: 'success',
  },
  {
    variant: 'destructive',
    label: 'Destructive',
    title: '清空发布缓存？',
    description: '清空后所有边缘节点将在下次请求时重新回源构建。',
    body: '破坏性确认建议设置 role="alertdialog" 并将 autofocus 放在安全的取消按钮上。',
    icon: 'error',
    role: 'alertdialog',
  },
  {
    variant: 'success',
    label: 'Success',
    title: '发布校验通过',
    description: '所有构建产物与类型声明均已通过检查。',
    body: '可在下方继续查看本次构建摘要或直接关闭抽屉返回工作区。',
    icon: 'success',
  },
  {
    variant: 'warning',
    label: 'Warning',
    title: '即将达到限额',
    description: '当前空间存储用量已达到 90%。',
    body: '建议及时清理历史归档产物或调整保留周期策略。',
    icon: 'warning',
    role: 'alertdialog',
  },
  {
    variant: 'info',
    label: 'Info',
    title: '无障碍与快捷键',
    description: '支持完整键盘导航与屏幕阅读器语义。',
    body: '按 Tab 在抽屉内循环聚焦，按 Escape 关闭当前最顶层抽屉并归还焦点。',
    icon: 'info',
  },
];

const activeItem = ref<VariantItem | null>(null);
const visible = ref(false);

function openVariant(item: VariantItem) {
  activeItem.value = item;
  visible.value = true;
}
</script>

<template>
  <div class="demo-row">
    <PlButton
      v-for="item in items"
      :key="item.variant"
      variant="outline"
      size="small"
      @click="openVariant(item)"
    >
      {{ item.label }}
    </PlButton>

    <PlDrawer
      v-if="activeItem"
      v-model="visible"
      :variant="activeItem.variant"
      :role="activeItem.role ?? 'dialog'"
      :title="activeItem.title"
      :description="activeItem.description"
      size="small"
    >
      <template #prefix>
        <PlIcon :name="activeItem.icon" :size="20" />
      </template>
      <p class="demo-text">
        {{ activeItem.body }}
      </p>
      <template #footer="{ close }">
        <PlButton
          variant="secondary"
          :autofocus="activeItem.variant === 'destructive'"
          @click="close"
        >
          取消
        </PlButton>
        <PlButton
          :variant="activeItem.variant === 'destructive' ? 'destructive' : 'default'"
          @click="close"
        >
          {{ activeItem.variant === 'destructive' ? '确认清空' : '知道了' }}
        </PlButton>
      </template>
    </PlDrawer>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.demo-text {
  margin: 0;
}
</style>
