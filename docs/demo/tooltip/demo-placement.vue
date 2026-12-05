<script setup lang="ts">
import { PlButton, PlTooltip } from 'peili-ui';
</script>

<template>
  <div class="demo-grid">
    <div class="demo-row demo-row--center">
      <PlTooltip content="上左提示" placement="top-start">
        <PlButton variant="secondary" size="small">
          Top Start
        </PlButton>
      </PlTooltip>
      <PlTooltip content="上方提示" placement="top">
        <PlButton variant="secondary" size="small">
          Top
        </PlButton>
      </PlTooltip>
      <PlTooltip content="上右提示" placement="top-end">
        <PlButton variant="secondary" size="small">
          Top End
        </PlButton>
      </PlTooltip>
    </div>

    <div class="demo-middle">
      <div class="demo-col">
        <PlTooltip content="左上提示" placement="left-start">
          <PlButton variant="secondary" size="small">
            Left Start
          </PlButton>
        </PlTooltip>
        <PlTooltip content="左侧提示" placement="left">
          <PlButton variant="secondary" size="small">
            Left
          </PlButton>
        </PlTooltip>
        <PlTooltip content="左下提示" placement="left-end">
          <PlButton variant="secondary" size="small">
            Left End
          </PlButton>
        </PlTooltip>
      </div>

      <div class="demo-col">
        <PlTooltip content="右上提示" placement="right-start">
          <PlButton variant="secondary" size="small">
            Right Start
          </PlButton>
        </PlTooltip>
        <PlTooltip content="右侧提示" placement="right">
          <PlButton variant="secondary" size="small">
            Right
          </PlButton>
        </PlTooltip>
        <PlTooltip content="右下提示" placement="right-end">
          <PlButton variant="secondary" size="small">
            Right End
          </PlButton>
        </PlTooltip>
      </div>
    </div>

    <div class="demo-row demo-row--center">
      <PlTooltip content="下左提示" placement="bottom-start">
        <PlButton variant="secondary" size="small">
          Bottom Start
        </PlButton>
      </PlTooltip>
      <PlTooltip content="下方提示" placement="bottom">
        <PlButton variant="secondary" size="small">
          Bottom
        </PlButton>
      </PlTooltip>
      <PlTooltip content="下右提示" placement="bottom-end">
        <PlButton variant="secondary" size="small">
          Bottom End
        </PlButton>
      </PlTooltip>
    </div>
  </div>
</template>

<style scoped>
.demo-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 440px;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.demo-row--center {
  justify-content: center;
}

.demo-middle {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
