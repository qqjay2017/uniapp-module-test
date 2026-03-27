<script setup lang="ts">
export interface ActionSheetAction {
  name: string
  subname?: string
  color?: string
  disabled?: boolean
  loading?: boolean
  className?: string
  key?: string | number
  id?: string | number
  type?: string | number
  [field: string]: any
}

const props = withDefaults(
  defineProps<{
    show: boolean
    actions?: ActionSheetAction[]
    title?: string
    description?: string
    cancelText?: string
    closeOnClickAction?: boolean
    closeOnClickOverlay?: boolean
    round?: boolean
    safeAreaInsetBottom?: boolean
  }>(),
  {
    actions: () => [],
    title: '',
    description: '',
    cancelText: '取消',
    closeOnClickAction: false,
    closeOnClickOverlay: false,
    round: true,
    safeAreaInsetBottom: true,
  },
)

const emit = defineEmits<{
  (e: 'update:show', value: boolean): void
  (e: 'select', action: ActionSheetAction, index: number): void
  (e: 'cancel'): void
  (e: 'open'): void
  (e: 'close'): void
  (e: 'opened'): void
  (e: 'closed'): void
}>()

function close() {
  emit('update:show', false)
  emit('close')
}

function onClickOverlay() {
  if (props.closeOnClickOverlay) {
    close()
  }
}

function onSelect(action: ActionSheetAction, index: number) {
  if (action.disabled || action.loading)
    return
  emit('select', action, index)
  if (props.closeOnClickAction) {
    close()
  }
}

function onCancel() {
  close()
  emit('cancel')
}
</script>

<template>
  <view v-if="show" class="action-sheet-overlay" @tap="onClickOverlay" />
  <view class="action-sheet" :class="{ 'action-sheet--show': show, 'action-sheet--round': round }">
    <!-- 标题 -->
    <view v-if="title" class="action-sheet__header">
      {{ title }}
      <view class="action-sheet__close" @tap="close">
        ✕
      </view>
    </view>

    <!-- 描述 -->
    <view v-if="description" class="action-sheet__description">
      {{ description }}
    </view>

    <!-- 选项列表 -->
    <view class="action-sheet__content">
      <view
        v-for="(action, index) in actions"
        :key="index"
        class="action-sheet__item"
        :class="{
          'action-sheet__item--disabled': action.disabled,
          'action-sheet__item--loading': action.loading,
        }"
        :style="action.color ? { color: action.color } : {}"
        hover-class="action-sheet__item--hover"
        :hover-stay-time="70"
        @tap="onSelect(action, index)"
      >
        <text v-if="action.loading" class="action-sheet__loading">...</text>
        <template v-else>
          <text class="action-sheet__name">{{ action.name }}</text>
          <text v-if="action.subname" class="action-sheet__subname">{{ action.subname }}</text>
        </template>
      </view>
    </view>

    <!-- 取消按钮 -->
    <template v-if="cancelText">
      <view class="action-sheet__gap" />
      <view class="action-sheet__cancel" hover-class="action-sheet__item--hover" :hover-stay-time="70" @tap="onCancel">
        {{ cancelText }}
      </view>
    </template>

    <!-- 安全区域 -->
    <view v-if="safeAreaInsetBottom" class="action-sheet__safe-area" />
  </view>
</template>

<style lang="scss" scoped>
.action-sheet-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
}

.action-sheet {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  background: #fff;
  transform: translateY(100%);
  transition: transform 0.3s ease;

  &--show {
    transform: translateY(0);
  }

  &--round {
    border-radius: 32rpx 32rpx 0 0;
  }

  &__header {
    position: relative;
    padding: 24rpx 32rpx;
    font-size: 32rpx;
    font-weight: 600;
    text-align: center;
    line-height: 48rpx;
    color: #323233;
  }

  &__close {
    position: absolute;
    top: 24rpx;
    right: 32rpx;
    padding: 0 16rpx;
    font-size: 36rpx;
    color: #969799;
  }

  &__description {
    padding: 16rpx 32rpx;
    font-size: 28rpx;
    text-align: center;
    color: #969799;
    line-height: 40rpx;
  }

  &__content {
    /* 空 */
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 28rpx 32rpx;
    font-size: 32rpx;
    color: #323233;
    line-height: 44rpx;
    background: #fff;

    &--hover {
      background: #f2f3f5;
    }

    &--disabled {
      color: #c8c9cc;
      pointer-events: none;
    }

    &--loading {
      color: #c8c9cc;
      pointer-events: none;
    }
  }

  &__name {
    font-weight: 500;
  }

  &__subname {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: #969799;
    line-height: 36rpx;
  }

  &__loading {
    font-size: 40rpx;
    color: #969799;
  }

  &__gap {
    height: 16rpx;
    background: #f7f8fa;
  }

  &__cancel {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 28rpx 32rpx;
    font-size: 32rpx;
    color: #646566;
    line-height: 44rpx;
    background: #fff;
  }

  &__safe-area {
    padding-bottom: env(safe-area-inset-bottom);
  }
}
</style>
