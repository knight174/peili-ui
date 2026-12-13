<template>
  <div class="demo-position">
    <div class="demo-controls">
      <PlButton
        v-for="pos in positions"
        :key="pos"
        size="small"
        :variant="position === pos ? 'default' : 'outline'"
        @click="position = pos"
      >
        {{ pos }}
      </PlButton>
      <PlButton
        size="small"
        :variant="activation === 'manual' ? 'default' : 'outline'"
        @click="activation = activation === 'automatic' ? 'manual' : 'automatic'"
      >
        激活模式：{{ activation }}
      </PlButton>
    </div>

    <PlTabs v-model="active" :position="position" :activation="activation">
      <PlTabPane name="profile" label="个人资料">
        <p class="demo-text">
          当方位为 <code>left</code> 或 <code>right</code> 时，键盘方向键自动切换为 ↑ / ↓ 纵向导航。
        </p>
      </PlTabPane>
      <PlTabPane name="security" label="安全设置">
        <p class="demo-text">
          在 <code>manual</code> 模式下，方向键仅移动焦点，按 Enter 或 Space 确认后才切换面板。
        </p>
      </PlTabPane>
      <PlTabPane name="notify" label="消息通知">
        <p class="demo-text">
          支持配置邮件、站内信与系统提醒偏好。
        </p>
      </PlTabPane>
    </PlTabs>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PlButton, PlTabs, PlTabPane, type TabsActivation, type TabsPosition } from 'peili-ui';

const positions: TabsPosition[] = ['top', 'bottom', 'left', 'right'];
const position = ref<TabsPosition>('left');
const activation = ref<TabsActivation>('automatic');
const active = ref('profile');
</script>

<style scoped>
.demo-position {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.demo-text {
  margin: 0;
  font-size: 14px;
  color: rgb(var(--pl-foreground));
}
</style>
