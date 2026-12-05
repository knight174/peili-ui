<script setup lang="ts">
import { ref } from 'vue';
import { PlSelect, type SelectOptionItem, type SelectValue } from 'peili-ui';

const city = ref<SelectValue>('shanghai');

const options: SelectOptionItem[] = [
  {
    label: '热门城市',
    options: [
      { label: '上海', value: 'shanghai' },
      { label: '北京', value: 'beijing' },
      { label: '深圳', value: 'shenzhen' },
    ],
  },
  {
    label: '其他城市',
    options: [
      { label: '杭州', value: 'hangzhou' },
      { label: '成都', value: 'chengdu' },
    ],
  },
  {
    label: '暂未开通',
    disabled: true,
    options: [
      { label: '拉萨', value: 'lhasa' },
    ],
  },
];
</script>

<template>
  <div class="demo-box">
    <PlSelect v-model="city" :options="options" placeholder="请选择城市" />
  </div>
</template>

<style scoped>
.demo-box {
  max-width: 320px;
}
</style>
