<script setup lang="ts">
import { PlButton } from 'peili-ui';
</script>

<template>
  <div class="demo-icons">
    <div class="btns">
      <PlButton>
        <template #prefix>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </template>
        新建项目
      </PlButton>
      <PlButton variant="secondary">
        下一步
        <template #suffix>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </template>
      </PlButton>
    </div>

    <div class="btns">
      <PlButton icon size="xs" variant="outline" aria-label="添加">
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 3v10M3 8h10"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </PlButton>
      <PlButton icon size="small" variant="outline" aria-label="添加">
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 3v10M3 8h10"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </PlButton>
      <PlButton icon variant="secondary" aria-label="搜索">
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.5" />
          <path
            d="M10.5 10.5 13.5 13.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </PlButton>
      <PlButton icon size="large" variant="ghost" aria-label="关闭">
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <path
            d="M4 4l8 8M12 4l-8 8"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </PlButton>
    </div>
  </div>
</template>

<style scoped>
.demo-icons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
