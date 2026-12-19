/** 跨实例递增的标签 ID 种子（必须放在模块作用域，避免 script setup 多实例冲突） */
let sliderUidSeed = 0;

export function createSliderUid(): number {
  sliderUidSeed += 1;
  return sliderUidSeed;
}
