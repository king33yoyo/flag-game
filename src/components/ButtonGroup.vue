<template>
  <view class="button-group">
    <button
      v-for="(button, index) in buttons"
      :key="index"
      :class="['button-item', button.type || 'primary']"
      :disabled="button.disabled"
      @click="handleClick(button, index)"
    >
      <text class="button-text">{{ button.text }}</text>
    </button>
  </view>
</template>

<script setup lang="ts">
interface ButtonItem {
  text: string
  type?: 'primary' | 'success' | 'warning' | 'error'
  disabled?: boolean
  action?: () => void
}

defineProps<{
  buttons: ButtonItem[]
}>()

const emit = defineEmits<{
  click: [button: ButtonItem, index: number]
}>()

const handleClick = (button: ButtonItem, index: number) => {
  if (button.disabled) return

  if (button.action) {
    button.action()
  }

  emit('click', button, index)
}
</script>

<style scoped>
.button-group {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  padding: 20rpx;
}

.button-item {
  border-radius: 50rpx;
  border: none;
  padding: 20rpx 40rpx;
  font-size: 28rpx;
  transition: all 0.3s ease;
}

.button-item:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.button-text {
  color: #ffffff;
  font-weight: 500;
}

/* 主要按钮 */
.button-item.primary {
  background: linear-gradient(45deg, #007AFF, #00C6FF);
}

.button-item.primary:active {
  background: linear-gradient(45deg, #0056b3, #0099cc);
}

/* 成功按钮 */
.button-item.success {
  background: linear-gradient(45deg, #4CD964, #5AC8FA);
}

.button-item.success:active {
  background: linear-gradient(45deg, #3da852, #4ba8d3);
}

/* 警告按钮 */
.button-item.warning {
  background: linear-gradient(45deg, #F0AD4E, #FF9500);
}

.button-item.warning:active {
  background: linear-gradient(45deg, #d89a3f, #d67f00);
}

/* 错误按钮 */
.button-item.error {
  background: linear-gradient(45deg, #DD524D, #FF3B30);
}

.button-item.error:active {
  background: linear-gradient(45deg, #c74540, #d62f2a);
}
</style>