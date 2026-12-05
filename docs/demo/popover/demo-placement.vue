<script setup lang="ts">
import { PlButton, PlPopover } from 'peili-ui';
</script>

<template>
  <div class="demo-grid">
    <div class="demo-row demo-row--center">
      <PlPopover title="Top Start" content="从锚点上方左侧对齐弹出。" placement="top-start">
        <PlButton variant="secondary" size="small">
          Top Start
        </PlButton>
      </PlPopover>
      <PlPopover title="Top" content="从锚点正上方居中弹出。" placement="top">
        <PlButton variant="secondary" size="small">
          Top
        </PlButton>
      </PlPopover>
      <PlPopover title="Top End" content="从锚点上方右侧对齐弹出。" placement="top-end">
        <PlButton variant="secondary" size="small">
          Top End
        </PlButton>
      </PlPopover>
    </div>

    <div class="demo-middle">
      <div class="demo-col">
        <PlPopover title="Left Start" content="从锚点左侧顶部对齐弹出。" placement="left-start">
          <PlButton variant="secondary" size="small">
            Left Start
          </PlButton>
        </PlPopover>
        <PlPopover title="Left" content="从锚点正左侧居中弹出。" placement="left">
          <PlButton variant="secondary" size="small">
            Left
          </PlButton>
        </PlPopover>
        <PlPopover title="Left End" content="从锚点左侧底部对齐弹出。" placement="left-end">
          <PlButton variant="secondary" size="small">
            Left End
          </PlButton>
        </PlPopover>
      </div>

      <div class="demo-col">
        <PlPopover title="Right Start" content="从锚点右侧顶部对齐弹出。" placement="right-start">
          <PlButton variant="secondary" size="small">
            Right Start
          </PlButton>
        </PlPopover>
        <PlPopover title="Right" content="从锚点正右侧居中弹出。" placement="right">
          <PlButton variant="secondary" size="small">
            Right
          </PlButton>
        </PlPopover>
        <PlPopover title="Right End" content="从锚点右侧底部对齐弹出。" placement="right-end">
          <PlButton variant="secondary" size="small">
            Right End
          </PlButton>
        </PlPopover>
      </div>
    </div>

    <div class="demo-row demo-row--center">
      <PlPopover title="Bottom Start" content="从锚点下方左侧对齐弹出。" placement="bottom-start">
        <PlButton variant="secondary" size="small">
          Bottom Start
        </PlButton>
      </PlPopover>
      <PlPopover title="Bottom" content="从锚点正下方居中弹出。" placement="bottom">
        <PlButton variant="secondary" size="small">
          Bottom
        </PlButton>
      </PlPopover>
      <PlPopover title="Bottom End" content="从锚点下方右侧对齐弹出。" placement="bottom-end">
        <PlButton variant="secondary" size="small">
          Bottom End
        </PlButton>
      </PlPopover>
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
