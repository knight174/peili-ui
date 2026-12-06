<script setup lang="ts">
import { PlAlert } from 'peili-ui';
</script>

<template>
  <div class="demo-stack">
    <PlAlert
      variant="info"
      title="系统将在今晚进行例行维护"
      description="预计维护窗口为 23:00 - 23:30，期间部分写入操作可能短暂不可用，请提前保存当前修改。"
    />

    <PlAlert variant="destructive" title="表单提交存在 2 项待修正错误">
      <ul class="demo-list">
        <li>项目标识仅支持小写字母、数字与连字符。</li>
        <li>回调地址必须使用 HTTPS 协议。</li>
      </ul>
    </PlAlert>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.demo-list {
  margin: 4px 0 0;
  padding-inline-start: 18px;
}

.demo-list li {
  margin: 2px 0;
}
</style>
