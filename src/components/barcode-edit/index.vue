<script setup lang="ts">
import type { BarcodeItem } from './types'
import { useBarcodeEdit } from './useBarcodeEdit'

const props = withDefaults(
  defineProps<{
    modelValue: BarcodeItem[]
    maxRows?: number
    disabled?: boolean
  }>(),
  {
    maxRows: 3,
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: BarcodeItem[]): void
}>()

const modelValue = computed(() => props.modelValue)
const maxRows = computed(() => props.maxRows)

const {
  list,
  canAddRow,
  addRow,
  removeRow,
  updateBarcode,
  removeImage,
  handleOcr,
  handleUploadImage,
  handleCopy,
  handleMoreAction,
} = useBarcodeEdit(modelValue, emit, maxRows)
</script>

<template>
  <view class="barcode-edit">
    <!-- 行列表 -->
    <view
      v-for="(item, index) in list"
      :key="index"
      class="barcode-edit__row"
    >
      <!-- 图片区域 -->
      <view class="barcode-edit__img-area">
        <!-- 有图片：展示缩略图 + 删除按钮 -->
        <view v-if="item.imgUrl" class="barcode-edit__img-wrapper">
          <image
            :src="item.imgUrl"
            mode="aspectFill"
            class="barcode-edit__img"
          />
          <view
            v-if="!disabled"
            class="barcode-edit__img-delete"
            @tap="removeImage(index)"
          >
            <view class="i-carbon-close text-xs text-white" />
          </view>
        </view>

        <!-- 没图片：上传按钮 -->
        <view v-else class="barcode-edit__img-placeholder">
          <view v-if="!disabled" class="barcode-edit__img-action" @tap="handleUploadImage(index)">
            <view class="i-carbon-upload text-lg text-gray-400" />
            <text class="barcode-edit__action-label">上传</text>
          </view>
          <text v-else class="text-xs text-gray-400">暂无图片</text>
        </view>
      </view>

      <!-- Barcode 输入框 + OCR/Copy 图标 -->
      <view class="barcode-edit__input-group">
        <input
          :value="item.barcode"
          :disabled="disabled"
          type="text"
          placeholder="请输入条码"
          class="barcode-edit__input"
          @input="(e: any) => updateBarcode(index, e.detail.value)"
        >
        <view class="barcode-edit__input-icon-divider" />
        <!-- 非禁用：OCR图标 -->
        <view v-if="!disabled" class="barcode-edit__input-icon" @tap="handleOcr(index)">
          <view class="i-carbon-scan text-lg text-gray-500" />
        </view>
        <!-- 禁用：Copy图标 -->
        <view v-else class="barcode-edit__input-icon" @tap="handleCopy(index)">
          <view class="i-carbon-copy text-lg text-gray-500" />
        </view>
      </view>

      <!-- 删除行按钮 -->
      <view
        v-if="!disabled"
        class="barcode-edit__row-delete"
        @tap="removeRow(index)"
      >
        <view class="i-carbon-trash-can text-lg text-red-400" />
      </view>
      <view
        v-if="disabled"
        class="barcode-edit__row-moreaction"
        @tap="handleMoreAction(index)"
      >
        <view class="i-carbon-overflow-menu-vertical text-lg text-gray-500" />
      </view>
    </view>

    <!-- 新增按钮 -->
    <view
      v-if="!disabled && canAddRow"
      class="barcode-edit__add-btn"
      @tap="addRow"
    >
      <view class="i-carbon-add mr-1 text-lg" />
      <text>添加条码</text>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.barcode-edit {
  --row-height: 90rpx;
  width: 100%;

  &__row {
    display: flex;
    align-items: center;
    padding: 16rpx 0;
    border-bottom: 1rpx solid #eee;
    gap: 16rpx;
  }

  &__img-area {
    flex-shrink: 0;
    width: var(--row-height);
    height: var(--row-height);
  }

  &__img-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 8rpx;
    overflow: hidden;
  }

  &__img {
    width: 100%;
    height: 100%;
  }

  &__img-delete {
    position: absolute;
    top: 0;
    right: 0;
    width: 28rpx;
    height: 28rpx;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0 8rpx 0 8rpx;
  }

  &__img-delete &__icon-text {
    color: #fff;
    font-size: 20rpx;
  }

  &__img-placeholder {
    width: 100%;
    height: 100%;
    border: 2rpx dashed #ccc;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #fafafa;
  }

  &__img-action {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    width: 100%;
  }

  &__action-label {
    font-size: 20rpx;
    color: #999;
    margin-top: 2rpx;
  }

  &__icon-text {
    color: #999;
  }

  &__input-group {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    height: var(--row-height);
    overflow: hidden;
  }

  &__input {
    flex: 1;
    height: 100%;
    padding: 0 16rpx;
    font-size: 28rpx;
    border: none;
    box-sizing: border-box;
  }

  &__input-icon-divider {
    width: 2rpx;
    height: 40rpx;
    background: #e0e0e0;
    flex-shrink: 0;
  }

  &__input-icon {
    flex-shrink: 0;
    width: var(--row-height);
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__row-delete {
    flex-shrink: 0;
    width: 56rpx;
    height: 56rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__row-moreaction {
    flex-shrink: 0;
    width: 56rpx;
    height: 56rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__add-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 80rpx;
    margin-top: 16rpx;
    border: 2rpx dashed #1890ff;
    border-radius: 8rpx;
    color: #1890ff;
    font-size: 28rpx;
  }
}
</style>
