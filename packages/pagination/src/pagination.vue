<template>
  <nav
    v-if="shouldRender"
    ref="rootRef"
    class="pl-pagination"
    :class="rootClasses"
    :aria-label="ariaLabel"
    :aria-busy="loading ? 'true' : undefined"
  >
    <!-- Simple compact mode -->
    <template v-if="simple">
      <PlButton
        class="pl-pagination__btn pl-pagination__prev"
        :variant="controlButtonVariant"
        :size="size"
        :icon="!prevText && !$slots.prev"
        :disabled="isPrevDisabled"
        :aria-label="prevAriaLabel"
        @click="handlePrev"
      >
        <slot name="prev">
          <template v-if="prevText">
            {{ prevText }}
          </template>
          <svg v-else viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M10 3.5L5.5 8l4.5 4.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </slot>
      </PlButton>

      <div class="pl-pagination__simple-pager">
        <PlInput
          v-model="simpleInput"
          class="pl-pagination__simple-input"
          :size="size"
          :variant="controlFieldVariant"
          :disabled="isInteractiveDisabled"
          :block="false"
          inputmode="numeric"
          :aria-label="currentPageAriaLabel"
          @enter="commitSimpleInput"
          @blur="commitSimpleInput"
        />
        <span class="pl-pagination__simple-slash" aria-hidden="true">/</span>
        <span class="pl-pagination__simple-total">{{ resolvedPageCount }}</span>
      </div>

      <PlButton
        class="pl-pagination__btn pl-pagination__next"
        :variant="controlButtonVariant"
        :size="size"
        :icon="!nextText && !$slots.next"
        :disabled="isNextDisabled"
        :aria-label="nextAriaLabel"
        @click="handleNext"
      >
        <slot name="next">
          <template v-if="nextText">
            {{ nextText }}
          </template>
          <svg v-else viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3.5L10.5 8L6 12.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </slot>
      </PlButton>
    </template>

    <!-- Full configurable layout mode -->
    <template v-else>
      <template v-for="(part, idx) in resolvedLayout" :key="`${part}-${idx}`">
        <!-- Total -->
        <span v-if="part === 'total'" class="pl-pagination__total">
          <slot name="total" :total="total" :range="itemRange" :page-count="resolvedPageCount">
            {{ formatLabel(totalText, { total }) }}
          </slot>
        </span>

        <!-- Page size selector (reuses PlSelect) -->
        <div v-else-if="part === 'sizes'" class="pl-pagination__sizes">
          <PlSelect
            :model-value="resolvedPageSize"
            class="pl-pagination__sizes-select"
            :options="pageSizeOptions"
            :size="size"
            :variant="controlFieldVariant"
            :disabled="isInteractiveDisabled"
            :block="false"
            :aria-label="sizesAriaLabel"
            @change="handlePageSizeChange"
          />
        </div>

        <!-- Prev button (reuses PlButton) -->
        <PlButton
          v-else-if="part === 'prev'"
          class="pl-pagination__btn pl-pagination__prev"
          :variant="controlButtonVariant"
          :size="size"
          :icon="!prevText && !$slots.prev"
          :disabled="isPrevDisabled"
          :aria-label="prevAriaLabel"
          @click="handlePrev"
        >
          <slot name="prev">
            <template v-if="prevText">
              {{ prevText }}
            </template>
            <svg v-else viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8l4.5 4.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </slot>
        </PlButton>

        <!-- Pager list (reuses PlButton) -->
        <ul v-else-if="part === 'pager'" class="pl-pagination__pager" role="list">
          <li v-for="item in pagerItems" :key="item.key" class="pl-pagination__pager-item">
            <PlButton
              v-if="item.type === 'page'"
              class="pl-pagination__page"
              :class="{ 'pl-pagination__page--active': item.page === resolvedCurrentPage }"
              :variant="
                item.page === resolvedCurrentPage ? activeButtonVariant : controlButtonVariant
              "
              :size="size"
              :disabled="isInteractiveDisabled"
              :aria-label="formatLabel(pageAriaLabel, { page: item.page })"
              :aria-current="item.page === resolvedCurrentPage ? 'page' : undefined"
              @click="goTo(item.page)"
            >
              {{ item.page }}
            </PlButton>

            <PlButton
              v-else
              class="pl-pagination__quick-jump"
              :variant="controlButtonVariant"
              :size="size"
              icon
              :disabled="isInteractiveDisabled"
              :aria-label="
                item.type === 'quick-prev'
                  ? formatLabel(quickPrevAriaLabel, { step: quickJumpStep })
                  : formatLabel(quickNextAriaLabel, { step: quickJumpStep })
              "
              @click="handleQuickJump(item.type)"
            >
              <span aria-hidden="true">···</span>
            </PlButton>
          </li>
        </ul>

        <!-- Next button (reuses PlButton) -->
        <PlButton
          v-else-if="part === 'next'"
          class="pl-pagination__btn pl-pagination__next"
          :variant="controlButtonVariant"
          :size="size"
          :icon="!nextText && !$slots.next"
          :disabled="isNextDisabled"
          :aria-label="nextAriaLabel"
          @click="handleNext"
        >
          <slot name="next">
            <template v-if="nextText">
              {{ nextText }}
            </template>
            <svg v-else viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </slot>
        </PlButton>

        <!-- Quick jumper (reuses PlInput) -->
        <div v-else-if="part === 'jumper'" class="pl-pagination__jumper">
          <span class="pl-pagination__jumper-text">{{ jumperPrefix }}</span>
          <PlInput
            v-model="jumperInput"
            class="pl-pagination__jumper-input"
            :size="size"
            :variant="controlFieldVariant"
            :disabled="isInteractiveDisabled"
            :block="false"
            inputmode="numeric"
            :aria-label="jumperAriaLabel"
            @enter="commitJumperInput"
            @blur="commitJumperInput"
          />
          <span class="pl-pagination__jumper-text">{{ jumperSuffix }}</span>
        </div>

        <!-- Custom slot -->
        <div v-else-if="part === 'slot' && $slots.default" class="pl-pagination__slot">
          <slot />
        </div>
      </template>
    </template>

    <span v-if="loading" class="pl-pagination__loading" aria-hidden="true">
      <svg class="pl-pagination__spinner" viewBox="0 0 16 16" fill="none">
        <circle
          cx="8"
          cy="8"
          r="6"
          stroke="currentColor"
          stroke-opacity="0.25"
          stroke-width="2"
        />
        <path
          d="M14 8a6 6 0 0 0-6-6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </span>
  </nav>
</template>

<script setup lang="ts">
import { computed, ref, useSlots, watch } from 'vue';
import { PlButton, type ButtonVariant } from '@peili-ui/button';
import { PlInput, type InputVariant } from '@peili-ui/input';
import { PlSelect, type SelectOption, type SelectValue } from '@peili-ui/select';
import {
  defaultPaginationProps,
  type PaginationEmits,
  type PaginationExpose,
  type PaginationLayoutPart,
  type PaginationProps,
  type PaginationSlots,
} from './props';

type PagerItem =
  | { type: 'page'; page: number; key: string }
  | { type: 'quick-prev'; key: string }
  | { type: 'quick-next'; key: string };

const VALID_LAYOUT_PARTS: Set<PaginationLayoutPart> = new Set([
  'total',
  'sizes',
  'prev',
  'pager',
  'next',
  'jumper',
  'slot',
]);

function formatLabel(
  template: string,
  vars: { [key: string]: string | number },
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''));
}

function replaceSinglePageEllipsis(list: PagerItem[]): PagerItem[] {
  const result: PagerItem[] = [];
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (item.type === 'quick-prev' || item.type === 'quick-next') {
      const prev = list[i - 1];
      const next = list[i + 1];
      if (prev?.type === 'page' && next?.type === 'page' && next.page - prev.page === 2) {
        const page = prev.page + 1;
        result.push({ type: 'page', page, key: `page-${page}` });
      } else {
        result.push(item);
      }
    } else {
      result.push(item);
    }
  }
  return result;
}

defineOptions({
  name: 'PlPagination',
});

const props = withDefaults(defineProps<PaginationProps>(), defaultPaginationProps());
const emit = defineEmits<PaginationEmits>();
defineSlots<PaginationSlots>();

const slots = useSlots();
const rootRef = ref<HTMLElement | null>(null);

const internalCurrentPage = ref(Math.max(1, Math.floor(props.defaultCurrentPage || 1)));
const internalPageSize = ref(Math.max(1, Math.floor(props.defaultPageSize || 10)));
const jumperInput = ref('');
const simpleInput = ref('');

const isCurrentControlled = computed(() => props.currentPage !== undefined);
const isPageSizeControlled = computed(() => props.pageSize !== undefined);

const resolvedPageSize = computed(() => {
  const raw = isPageSizeControlled.value ? props.pageSize! : internalPageSize.value;
  return Math.max(1, Math.floor(raw || 10));
});

const resolvedPageCount = computed(() => {
  if (props.pageCount !== undefined) {
    return Math.max(1, Math.floor(props.pageCount));
  }
  const safeTotal = Math.max(0, Number(props.total) || 0);
  return Math.max(1, Math.ceil(safeTotal / resolvedPageSize.value));
});

const resolvedCurrentPage = computed(() => {
  const raw = isCurrentControlled.value ? props.currentPage! : internalCurrentPage.value;
  const page = Math.floor(raw || 1);
  return Math.min(Math.max(1, page), resolvedPageCount.value);
});

watch(
  resolvedCurrentPage,
  (val) => {
    simpleInput.value = String(val);
  },
  { immediate: true },
);

function shouldAutoCorrectPage(): boolean {
  if (!props.autoCorrectPage || props.loading) {
    return false;
  }
  // total 暂为 0（请求中清空）时不要把页码打回 1
  if (props.pageCount === undefined && (Number(props.total) || 0) === 0) {
    return false;
  }
  return true;
}

/** total/pageCount 变少导致越界时，同步受控父状态或内部页码 */
watch(
  () => ({
    pageCount: resolvedPageCount.value,
    currentProp: props.currentPage,
    controlled: isCurrentControlled.value,
    loading: props.loading,
  }),
  ({ pageCount, currentProp, controlled }) => {
    if (!shouldAutoCorrectPage()) {
      return;
    }
    if (controlled) {
      if (currentProp === undefined) {
        return;
      }
      const raw = Math.floor(currentProp || 1);
      const clamped = Math.min(Math.max(1, raw), pageCount);
      if (clamped !== raw) {
        emit('update:currentPage', clamped);
        emit('current-change', clamped);
        emit('change', clamped, resolvedPageSize.value);
      }
      return;
    }
    if (internalCurrentPage.value > pageCount) {
      internalCurrentPage.value = pageCount;
      emit('update:currentPage', pageCount);
      emit('current-change', pageCount);
      emit('change', pageCount, resolvedPageSize.value);
    }
  },
);

const shouldRender = computed(() => !(props.hideOnSinglePage && resolvedPageCount.value <= 1));
const isInteractiveDisabled = computed(() => props.disabled || props.loading);
const isPrevDisabled = computed(
  () => isInteractiveDisabled.value || resolvedCurrentPage.value <= 1,
);
const isNextDisabled = computed(
  () => isInteractiveDisabled.value || resolvedCurrentPage.value >= resolvedPageCount.value,
);

const itemRange = computed<[number, number]>(() => {
  const safeTotal = Math.max(0, Number(props.total) || 0);
  if (safeTotal === 0) {
    return [0, 0];
  }
  const start = (resolvedCurrentPage.value - 1) * resolvedPageSize.value + 1;
  const end = Math.min(resolvedCurrentPage.value * resolvedPageSize.value, safeTotal);
  return [start, end];
});

const safePagerCount = computed(() => {
  const raw = Math.min(21, Math.max(5, Math.floor(props.pagerCount || 7)));
  return raw % 2 === 0 ? raw - 1 : raw;
});

const quickJumpStep = computed(() => Math.max(1, safePagerCount.value - 2));

const pagerItems = computed<PagerItem[]>(() => {
  const totalPages = resolvedPageCount.value;
  const current = resolvedCurrentPage.value;
  const maxVisible = safePagerCount.value;

  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, idx) => ({
      type: 'page',
      page: idx + 1,
      key: `page-${idx + 1}`,
    }));
  }

  const innerSlots = maxVisible - 2;
  const half = Math.floor(innerSlots / 2);
  const showPrevMore = current > half + 2;
  const showNextMore = current < totalPages - half - 1;

  const list: PagerItem[] = [{ type: 'page', page: 1, key: 'page-1' }];

  if (!showPrevMore && showNextMore) {
    for (let p = 2; p <= innerSlots + 1; p++) {
      list.push({ type: 'page', page: p, key: `page-${p}` });
    }
    list.push({ type: 'quick-next', key: 'quick-next' });
  } else if (showPrevMore && !showNextMore) {
    list.push({ type: 'quick-prev', key: 'quick-prev' });
    for (let p = totalPages - innerSlots; p <= totalPages - 1; p++) {
      list.push({ type: 'page', page: p, key: `page-${p}` });
    }
  } else {
    list.push({ type: 'quick-prev', key: 'quick-prev' });
    for (let p = current - half; p <= current + half; p++) {
      list.push({ type: 'page', page: p, key: `page-${p}` });
    }
    list.push({ type: 'quick-next', key: 'quick-next' });
  }

  list.push({ type: 'page', page: totalPages, key: `page-${totalPages}` });
  return replaceSinglePageEllipsis(list);
});

const pageSizeOptions = computed<SelectOption[]>(() => {
  const sizes = props.pageSizes.length > 0 ? props.pageSizes : [10, 20, 50, 100];
  const merged = sizes.includes(resolvedPageSize.value)
    ? sizes
    : [...sizes, resolvedPageSize.value];
  const uniqueSizes = Array.from(new Set(merged));
  return uniqueSizes.map((s) => ({
    label: `${s} ${props.pageSizeUnit}`,
    value: s,
  }));
});

const resolvedLayout = computed<PaginationLayoutPart[]>(() => {
  if (props.layout !== undefined) {
    const rawList = Array.isArray(props.layout)
      ? props.layout
      : props.layout.split(',').map((part) => part.trim() as PaginationLayoutPart);
    return rawList.filter((part) => VALID_LAYOUT_PARTS.has(part));
  }

  const list: PaginationLayoutPart[] = [];
  if (props.showTotal) {
    list.push('total');
  }
  list.push('prev', 'pager', 'next');
  if (props.showSizeChanger) {
    list.push('sizes');
  }
  if (props.showQuickJumper) {
    list.push('jumper');
  }
  if (slots.default) {
    list.push('slot');
  }
  return list;
});

const controlButtonVariant = computed<ButtonVariant>(() => {
  if (props.variant === 'filled') {
    return 'secondary';
  }
  if (props.variant === 'ghost') {
    return 'ghost';
  }
  return 'outline';
});

const activeButtonVariant = computed<ButtonVariant>(() => {
  if (props.variant === 'outline') {
    return 'outline';
  }
  return 'default';
});

const controlFieldVariant = computed<InputVariant>(() => {
  if (props.variant === 'filled') {
    return 'filled';
  }
  if (props.variant === 'ghost') {
    return 'ghost';
  }
  return 'outline';
});

function goTo(page: number) {
  if (isInteractiveDisabled.value) {
    return;
  }
  const clamped = Math.min(Math.max(1, Math.floor(page)), resolvedPageCount.value);
  if (clamped === resolvedCurrentPage.value) {
    simpleInput.value = String(clamped);
    return;
  }
  if (!isCurrentControlled.value) {
    internalCurrentPage.value = clamped;
  }
  emit('update:currentPage', clamped);
  emit('current-change', clamped);
  emit('change', clamped, resolvedPageSize.value);
}

function handlePrev() {
  if (isPrevDisabled.value) {
    return;
  }
  const nextPage = Math.max(1, resolvedCurrentPage.value - 1);
  goTo(nextPage);
  emit('prev-click', nextPage);
}

function handleNext() {
  if (isNextDisabled.value) {
    return;
  }
  const nextPage = Math.min(resolvedPageCount.value, resolvedCurrentPage.value + 1);
  goTo(nextPage);
  emit('next-click', nextPage);
}

function handleQuickJump(direction: 'quick-prev' | 'quick-next') {
  if (isInteractiveDisabled.value) {
    return;
  }
  const delta = direction === 'quick-prev' ? -quickJumpStep.value : quickJumpStep.value;
  goTo(resolvedCurrentPage.value + delta);
}

function setPageSize(size: number) {
  if (isInteractiveDisabled.value) {
    return;
  }
  const nextSize = Math.max(1, Math.floor(size));
  if (nextSize === resolvedPageSize.value) {
    return;
  }
  const prevPage = resolvedCurrentPage.value;
  if (!isPageSizeControlled.value) {
    internalPageSize.value = nextSize;
  }

  const nextTotalPages =
    props.pageCount !== undefined
      ? Math.max(1, Math.floor(props.pageCount))
      : Math.max(1, Math.ceil(Math.max(0, Number(props.total) || 0) / nextSize));
  const clampedPage = Math.min(prevPage, nextTotalPages);
  const pageChanged = clampedPage !== prevPage;

  if (pageChanged && !isCurrentControlled.value) {
    internalCurrentPage.value = clampedPage;
  }

  emit('update:pageSize', nextSize);
  emit('size-change', nextSize);
  if (pageChanged) {
    emit('update:currentPage', clampedPage);
    emit('current-change', clampedPage);
  }
  emit('change', clampedPage, nextSize);
}

function handlePageSizeChange(val: SelectValue) {
  if (typeof val === 'number') {
    setPageSize(val);
  } else if (typeof val === 'string' && val.trim() !== '') {
    const parsed = Number(val);
    if (!Number.isNaN(parsed)) {
      setPageSize(parsed);
    }
  }
}

function commitJumperInput() {
  const raw = jumperInput.value.trim();
  if (!raw) {
    return;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isNaN(parsed)) {
    goTo(parsed);
  }
  jumperInput.value = '';
}

function commitSimpleInput() {
  const raw = simpleInput.value.trim();
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isNaN(parsed)) {
    goTo(parsed);
  }
  simpleInput.value = String(resolvedCurrentPage.value);
}

const rootClasses = computed(() => [
  `pl-pagination--${props.variant}`,
  `pl-pagination--${props.size}`,
  `pl-pagination--align-${props.align}`,
  {
    'pl-pagination--simple': props.simple,
    'pl-pagination--block': props.block,
    'pl-pagination--disabled': props.disabled,
    'pl-pagination--loading': props.loading,
  },
]);

defineExpose<PaginationExpose>({
  goTo,
  prev: handlePrev,
  next: handleNext,
  setPageSize,
  el: () => rootRef.value ?? undefined,
});
</script>
