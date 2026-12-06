<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlToaster, useToast } from 'peili-ui';

const { toast, clear } = useToast('demo-basic');
const count = ref(0);

function showBasic() {
  count.value += 1;
  toast({
    title: `草稿已保存（#${count.value}）`,
    description: '您的最新修改已同步至云端，鼠标悬停或聚焦按钮可暂停关闭。',
    showProgress: true,
  });
}

function showPersistent() {
  toast({
    title: '系统维护通知',
    description: '今晚 23:00 将进行例行维护，请提前保存未提交的数据。',
    variant: 'info',
    persistent: true,
  });
}
</script>

<template>
  <div class="demo-row">
    <PlButton @click="showBasic">
      触发轻提示
    </PlButton>
    <PlButton variant="secondary" @click="showPersistent">
      常驻通知（不自动关闭）
    </PlButton>
    <PlButton variant="outline" @click="clear()">
      清空当前通知
    </PlButton>
  </div>

  <PlToaster toaster-id="demo-basic" />
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
</style>
