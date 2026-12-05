<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlTooltip } from 'peili-ui';

const disabled = ref(true);
</script>

<template>
  <div class="demo-row">
    <PlTooltip content="延迟 400ms 后显示，离开 200ms 后关闭" :open-delay="400" :close-delay="200">
      <PlButton variant="outline">
        延迟打开 / 关闭
      </PlButton>
    </PlTooltip>

    <PlTooltip content="指针移入提示区不会保持展开，也不拦截底层事件" :interactive="false">
      <PlButton variant="outline">
        非交互提示
      </PlButton>
    </PlTooltip>

    <PlTooltip content="切换启用后即可看到此提示" :disabled="disabled">
      <PlButton variant="secondary" @click="disabled = !disabled">
        {{ disabled ? '当前禁用提示（点击启用）' : '当前启用提示（点击禁用）' }}
      </PlButton>
    </PlTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
