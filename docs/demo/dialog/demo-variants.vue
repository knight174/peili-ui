<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlDialog, PlIcon, type DialogRole, type DialogVariant } from 'peili-ui';

interface VariantItem {
  variant: DialogVariant;
  label: string;
  title: string;
  description: string;
  body: string;
  icon: string;
  role?: DialogRole;
}

const items: VariantItem[] = [
  {
    variant: 'default',
    label: 'Default',
    title: '默认对话框',
    description: '标准卡片表面与描边，适合通用信息展示与交互。',
    body: '默认变体使用卡片语义背景与标准圆角阴影，自动适配明暗主题。',
    icon: 'info',
  },
  {
    variant: 'secondary',
    label: 'Secondary',
    title: '次要表面',
    description: '柔和次要背景色，适合辅助说明或轻量配置。',
    body: '适合不需要强视觉冲击的辅助弹窗或只读详情预览。',
    icon: 'info',
  },
  {
    variant: 'primary',
    label: 'Primary',
    title: '主流程确认',
    description: '突出品牌主色描边与图标强调。',
    body: '用于引导用户完成关键操作或确认核心流程变更。',
    icon: 'check-circle',
  },
  {
    variant: 'destructive',
    label: 'Destructive',
    title: '删除此项目？',
    description: '删除后该项目及其构建记录将无法恢复。',
    body: '破坏性确认推荐配合 role="alertdialog" 并将 autofocus 放在安全的取消按钮上。',
    icon: 'alert-circle',
    role: 'alertdialog',
  },
  {
    variant: 'success',
    label: 'Success',
    title: '部署成功',
    description: '所有 17 个子包已完成构建并校验通过。',
    body: '可前往控制台查看发布日志或直接访问线上预览地址。',
    icon: 'check-circle',
  },
  {
    variant: 'warning',
    label: 'Warning',
    title: '配额即将耗尽',
    description: '当前项目本月构建时长已使用 92%。',
    body: '建议及时调整构建缓存策略或升级套餐额度，避免影响后续发布。',
    icon: 'alert-triangle',
    role: 'alertdialog',
  },
  {
    variant: 'info',
    label: 'Info',
    title: '快捷键说明',
    description: '支持完整键盘导航与无障碍屏幕阅读器交互。',
    body: '按 Tab 在弹窗内循环聚焦，按 Escape 关闭最顶层弹窗并归还焦点。',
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

    <PlDialog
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
          {{ activeItem.variant === 'destructive' ? '确认删除' : '知道了' }}
        </PlButton>
      </template>
    </PlDialog>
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
