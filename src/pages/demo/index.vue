<template>
  <view class="demo-container">
    <view class="demo-header">
      <text class="demo-title">组件示例</text>
      <text class="demo-subtitle">展示各种组件的使用方法</text>
    </view>

    <Card title="按钮组组件">
      <ButtonGroup
        :buttons="buttons"
        @click="handleButtonClick"
      />
    </Card>

    <Card title="加载组件">
      <view class="demo-section">
        <button class="demo-button" @click="showLoading = true">显示加载</button>
        <Loading :visible="showLoading" text="加载中..." />
      </view>
    </Card>

    <Card title="卡片组件">
      <view class="demo-section">
        <Card title="嵌套卡片">
          <text>这是一个嵌套的卡片示例</text>
        </Card>
      </view>
    </Card>

    <Card title="工具函数">
      <view class="demo-section">
        <button class="demo-button" @click="testUtils">测试工具函数</button>
        <text class="demo-result">{{ utilsResult }}</text>
      </view>
    </Card>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { formatTime, showToast } from '@/utils'
import Card from '@/components/Card.vue'
import ButtonGroup from '@/components/ButtonGroup.vue'
import Loading from '@/components/Loading.vue'

const showLoading = ref(false)
const utilsResult = ref('')

const buttons = ref([
  { text: '主要按钮', type: 'primary' },
  { text: '成功按钮', type: 'success' },
  { text: '警告按钮', type: 'warning' },
  { text: '错误按钮', type: 'error' }
])

const handleButtonClick = (button: any, index: number) => {
  showToast(`点击了${button.text}`)
}

const testUtils = () => {
  const now = Date.now()
  const formattedTime = formatTime(now, 'YYYY-MM-DD HH:mm:ss')
  utilsResult.value = `当前时间：${formattedTime}`

  // 3秒后自动隐藏
  setTimeout(() => {
    showLoading.value = false
  }, 3000)
}

// 页面显示时自动显示加载效果
onShow(() => {
  showLoading.value = true
  setTimeout(() => {
    showLoading.value = false
  }, 1500)
})
</script>

<style scoped>
.demo-container {
  padding: 20rpx;
}

.demo-header {
  text-align: center;
  padding: 40rpx 0;
}

.demo-title {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.demo-subtitle {
  font-size: 28rpx;
  color: #666;
  display: block;
}

.demo-section {
  padding: 20rpx 0;
}

.demo-button {
  background: #007AFF;
  color: #fff;
  border: none;
  border-radius: 50rpx;
  padding: 20rpx 40rpx;
  font-size: 28rpx;
  margin-bottom: 20rpx;
}

.demo-result {
  font-size: 24rpx;
  color: #666;
  display: block;
  text-align: center;
}
</style>