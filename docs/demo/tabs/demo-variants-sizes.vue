<template>
  <div class="demo-variants">
    <div v-for="variant in variants" :key="variant.value" class="demo-block">
      <span class="demo-label">{{ variant.label }}</span>
      <PlTabs default-value="a" :variant="variant.value">
        <PlTabPane name="a" label="全部任务">
          展示全部进行中与已完成任务。
        </PlTabPane>
        <PlTabPane name="b" label="进行中">
          聚焦当前待处理的事项清单。
        </PlTabPane>
        <PlTabPane name="c" label="已完成">
          归档近期交付的里程碑记录。
        </PlTabPane>
      </PlTabs>
    </div>

    <div class="demo-block">
      <span class="demo-label">尺寸对比（xs / small / default / large）</span>
      <div class="demo-sizes">
        <PlTabs
          v-for="size in sizes"
          :key="size"
          default-value="1"
          variant="segmented"
          :size="size"
        >
          <PlTabPane name="1" :label="`尺寸 ${size}`" />
          <PlTabPane name="2" label="选项卡二" />
        </PlTabs>
      </div>
    </div>

    <div class="demo-block">
      <span class="demo-label">可关闭 × 变体（关闭钮与触发器同属一个视觉整体）</span>
      <div class="demo-sizes">
        <PlTabs
          v-for="variant in closableVariants"
          :key="`closable-${variant.value}`"
          v-model="closableActive[variant.value]"
          :variant="variant.value"
          closable
          @tab-remove="(name) => handleClosableRemove(variant.value, name)"
        >
          <PlTabPane
            v-for="pane in closablePanes[variant.value]"
            :key="pane.name"
            :name="pane.name"
            :label="pane.label"
            :closable="closablePanes[variant.value].length > 1"
          />
        </PlTabs>
      </div>
    </div>

    <div class="demo-block">
      <span class="demo-label">segmented 默认紧凑 vs stretch 撑满</span>
      <div class="demo-sizes">
        <PlTabs default-value="a" variant="segmented">
          <PlTabPane name="a" label="紧凑" />
          <PlTabPane name="b" label="包裹内容" />
        </PlTabs>
        <PlTabs default-value="a" variant="segmented" stretch>
          <PlTabPane name="a" label="等宽撑满" />
          <PlTabPane name="b" label="选项卡二" />
          <PlTabPane name="c" label="选项卡三" />
        </PlTabs>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { PlTabs, PlTabPane, type TabKey, type TabsSize, type TabsVariant } from 'peili-ui';

const variants: Array<{ label: string; value: TabsVariant }> = [
  { label: 'line（默认下划线）', value: 'line' },
  { label: 'card（卡片式）', value: 'card' },
  { label: 'pills（胶囊式）', value: 'pills' },
  { label: 'segmented（分段式）', value: 'segmented' },
];

const closableVariants = variants.filter((item) => item.value !== 'line');
const sizes: TabsSize[] = ['xs', 'small', 'default', 'large'];

function createPanes() {
  return [
    { name: 'a', label: '概览' },
    { name: 'b', label: '详情' },
    { name: 'c', label: '设置' },
  ];
}

const closablePanes = reactive<{ [key: string]: Array<{ name: string; label: string }> }>({
  card: createPanes(),
  pills: createPanes(),
  segmented: createPanes(),
});

const closableActive = reactive<{ [key: string]: TabKey }>({
  card: 'a',
  pills: 'a',
  segmented: 'a',
});

function handleClosableRemove(variant: TabsVariant, name: TabKey) {
  const list = closablePanes[variant];
  if (!list || list.length <= 1) {
    return;
  }
  const idx = list.findIndex((item) => item.name === name);
  if (idx < 0) {
    return;
  }
  list.splice(idx, 1);
  if (closableActive[variant] === name) {
    const nextPane = list[idx] ?? list[idx - 1];
    closableActive[variant] = nextPane.name;
  }
}
</script>

<style scoped>
.demo-variants {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.demo-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.demo-label {
  font-size: 13px;
  color: rgb(var(--pl-muted-foreground));
}

.demo-sizes {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
