<template>
  <view class="flag-detail-container">
    <!-- 国旗展示 -->
    <view class="flag-display">
      <view class="flag-background">
        <image
          :src="`/static/flags/${flagData?.filename}`"
          class="flag-image"
          mode="aspectFit"
          @error="handleImageError"
        />
      </view>

      <view class="flag-info">
        <text class="flag-name">{{ flagData?.name }}</text>
        <text class="flag-english">{{ flagData?.englishName }}</text>
      </view>
    </view>

    <!-- 国家信息 -->
    <view class="country-info">
      <view class="info-section">
        <view class="section-title">基本信息</view>
        <view class="info-grid">
          <view class="info-item">
            <text class="info-label">首都</text>
            <text class="info-value">{{ flagData?.capital }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">大洲</text>
            <text class="info-value">{{ flagData?.continent }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">人口</text>
            <text class="info-value">{{ formatNumber(flagData?.population) }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">面积</text>
            <text class="info-value">{{ formatArea(flagData?.area) }}</text>
          </view>
        </view>
      </view>

      <view class="info-section">
        <view class="section-title">文化信息</view>
        <view class="info-grid">
          <view class="info-item">
            <text class="info-label">官方语言</text>
            <text class="info-value">{{ flagData?.language }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">货币</text>
            <text class="info-value">{{ flagData?.currency }}</text>
          </view>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-section">
        <button class="action-btn primary" @click="goToFlagGame">
          开始答题
        </button>
        <button class="action-btn secondary" @click="goBack">
          返回国旗库
        </button>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-container">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 错误状态 -->
    <view v-if="error" class="error-container">
      <text class="error-text">{{ error }}</text>
      <button class="retry-btn" @click="loadFlagData">重试</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getFlagById, type FlagData } from '@/data/flags'
import { onLoad } from '@dcloudio/uni-app'

// 页面参数
const flagId = ref<number>(0)

// 数据状态
const flagData = ref<FlagData | null>(null)
const loading = ref(true)
const error = ref('')

// 生命周期
onLoad((options) => {
  if (options?.id) {
    flagId.value = parseInt(options.id)
    loadFlagData()
  } else {
    error.value = '参数错误：缺少国家ID'
    loading.value = false
  }
})

// 方法
const loadFlagData = () => {
  loading.value = true
  error.value = ''

  try {
    const flag = getFlagById(flagId.value)
    if (flag) {
      flagData.value = flag
    } else {
      error.value = '未找到该国家信息'
    }
  } catch (err) {
    error.value = '加载失败，请重试'
    console.error('加载国旗数据失败:', err)
  } finally {
    loading.value = false
  }
}

const formatNumber = (num?: number): string => {
  if (!num) return '未知'
  if (num >= 100000000) {
    return `${(num / 100000000).toFixed(1)}亿`
  } else if (num >= 10000) {
    return `${(num / 10000).toFixed(1)}万`
  }
  return num.toString()
}

const formatArea = (area?: number): string => {
  if (!area) return '未知'
  if (area >= 10000) {
    return `${(area / 10000).toFixed(1)}万平方公里`
  }
  return `${area}平方公里`
}

const goToFlagGame = () => {
  uni.switchTab({
    url: '/pages/index/index'
  })
}

const goBack = () => {
  uni.navigateBack()
}

const handleImageError = () => {
  console.log('国旗图片加载失败')
}
</script>

<style scoped>
.flag-detail-container {
  min-height: 100vh;
  background: #f8f8f8;
}

/* 国旗展示 */
.flag-display {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 40rpx 40rpx;
  text-align: center;
}

.flag-background {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  backdrop-filter: blur(10rpx);
}

.flag-image {
  width: 200rpx;
  height: 133rpx;
  border-radius: 10rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.3);
}

.flag-info {
  color: white;
}

.flag-name {
  font-size: 48rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 10rpx;
}

.flag-english {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
}

/* 国家信息 */
.country-info {
  padding: 30rpx;
}

.info-section {
  background: white;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 2rpx solid #f0f0f0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30rpx;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 10rpx;
}

.info-value {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  line-height: 1.4;
}

/* 操作按钮 */
.action-section {
  margin-top: 40rpx;
}

.action-btn {
  width: 100%;
  padding: 30rpx;
  border: none;
  border-radius: 50rpx;
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.action-btn.primary {
  background: linear-gradient(45deg, #007AFF, #00C6FF);
  color: white;
}

.action-btn.secondary {
  background: #f0f0f0;
  color: #333;
}

/* 加载状态 */
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400rpx;
}

.loading-text {
  font-size: 28rpx;
  color: #999;
}

/* 错误状态 */
.error-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400rpx;
  padding: 40rpx;
}

.error-text {
  font-size: 28rpx;
  color: #DD524D;
  margin-bottom: 30rpx;
  text-align: center;
}

.retry-btn {
  background: #DD524D;
  color: white;
  border: none;
  border-radius: 50rpx;
  padding: 20rpx 60rpx;
  font-size: 28rpx;
}
</style>