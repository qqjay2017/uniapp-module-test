import type { Ref } from 'vue'
import type { BarcodeItem } from './types'

export function useBarcodeEdit(
  modelValue: Ref<BarcodeItem[]>,
  emit: (event: 'update:modelValue', value: BarcodeItem[]) => void,
  maxRows: Ref<number>,
) {
  const list = computed({
    get: () => modelValue.value,
    set: val => emit('update:modelValue', val),
  })

  const canAddRow = computed(() => list.value.length < maxRows.value)

  function addRow() {
    if (!canAddRow.value)
      return
    list.value = [...list.value, { barcode: '', imgUrl: '' }]
  }

  function removeRow(index: number) {
    const newList = [...list.value]
    newList.splice(index, 1)
    list.value = newList
  }

  function updateBarcode(index: number, value: string) {
    const newList = [...list.value]
    newList[index] = { ...newList[index], barcode: value }
    list.value = newList
  }

  function updateImgUrl(index: number, url: string) {
    const newList = [...list.value]
    newList[index] = { ...newList[index], imgUrl: url }
    list.value = newList
  }

  function removeImage(index: number) {
    updateImgUrl(index, '')
  }

  function handleOcr(index: number) {
    // TODO: OCR 逻辑
    console.log('OCR triggered for row', index)
  }

  function handleUploadImage(index: number) {
    // TODO: 上传图片逻辑
    console.log('Upload image triggered for row', index)
  }

  function handleCopy(index: number) {
    // TODO: 复制逻辑
    console.log('Copy triggered for row', index)
  }

  function handleMoreAction(index: number) {
    // TODO: 更多操作逻辑
    console.log('More action triggered for row', index)
  }

  return {
    list,
    canAddRow,
    addRow,
    removeRow,
    updateBarcode,
    updateImgUrl,
    removeImage,
    handleOcr,
    handleUploadImage,
    handleCopy,
    handleMoreAction,
  }
}
