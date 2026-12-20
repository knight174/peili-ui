/** 模块级自增种子，避免 `<script setup>` 多实例 ID 冲突 */
let segmentedIdSeed = 0;

export function nextSegmentedId(prefix = 'pl-segmented') {
  segmentedIdSeed += 1;
  return `${prefix}-${segmentedIdSeed}`;
}
