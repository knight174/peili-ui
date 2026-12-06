<script setup lang="ts">
import { PlEmpty } from 'peili-ui';
</script>

<template>
  <div class="empty-preset-grid">
    <PlEmpty
      preset="default"
      surface="card"
      size="small"
      title="暂无数据"
      description="数据同步后会展示在这里"
    />
    <PlEmpty
      preset="search"
      variant="primary"
      surface="card"
      size="small"
      title="未找到匹配结果"
      description="尝试更换关键词或清除筛选条件"
    />
    <PlEmpty
      preset="network"
      variant="destructive"
      surface="card"
      size="small"
      title="网络连接异常"
      description="请检查网络后重试"
    />
    <PlEmpty
      preset="permission"
      variant="warning"
      surface="card"
      size="small"
      title="暂无访问权限"
      description="请联系空间管理员开通权限"
    />
    <PlEmpty preset="simple" surface="dashed" size="small" description="拖拽或导入数据至此区域" />
  </div>
</template>

<style scoped>
.empty-preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}
</style>
