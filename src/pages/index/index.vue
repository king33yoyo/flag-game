<template>
  <view class="game-home-container">
    <view class="game-header">
      <text class="game-title">🌍 国旗问答游戏</text>
      <text class="game-subtitle">测试你的国旗知识，挑战全球各大洲</text>
    </view>

    <view class="game-content">
      <view class="mode-selection">
        <text class="selection-title">选择游戏模式</text>
        <view class="mode-cards">
          <view
            :class="['mode-card', selectedMode === 'name' ? 'selected' : '']"
            @click="selectedMode = 'name'"
          >
            <text class="mode-card-icon">🚩</text>
            <text class="mode-card-title">看旗识国</text>
          </view>
          <view
            :class="['mode-card', selectedMode === 'flag' ? 'selected' : '']"
            @click="selectedMode = 'flag'"
          >
            <text class="mode-card-icon">🌍</text>
            <text class="mode-card-title">看国识旗</text>
          </view>
        </view>
      </view>

      <view class="region-selection">
        <text class="selection-title">选择区域</text>
        <view class="region-options">
          <view
            v-for="continent in continents"
            :key="continent.value"
            :class="['region-option', selectedRegion === continent.value ? 'selected' : '']"
            @click="selectedRegion = continent.value"
          >
            <text class="region-text">{{ continent.label }}</text>
          </view>
        </view>
      </view>

    </view>

    <view class="game-actions">
      <button class="start-btn" @click="startGame">开始游戏</button>
    </view>

    <!-- 加载组件 -->
    <Loading :visible="loading" text="加载中..." />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getFlagsByContinent, getRandomFlags } from '@/data/flags'
import { showToast } from '@/utils'
import Loading from '@/components/Loading.vue'

// 游戏状态
const selectedMode = ref<'name' | 'flag'>('name')
const selectedRegion = ref<string>('global')
const loading = ref(false)

// 从本地存储加载上次的选择
const loadLastSelection = () => {
  try {
    const lastMode = uni.getStorageSync('lastGameMode')
    const lastRegion = uni.getStorageSync('lastGameRegion')

    if (lastMode === 'name' || lastMode === 'flag') {
      selectedMode.value = lastMode
    }
    if (lastRegion) {
      selectedRegion.value = lastRegion
    }
  } catch (error) {
    console.log('加载上次选择失败:', error)
  }
}

// 保存选择到本地存储
const saveSelection = () => {
  try {
    uni.setStorageSync('lastGameMode', selectedMode.value)
    uni.setStorageSync('lastGameRegion', selectedRegion.value)
  } catch (error) {
    console.log('保存选择失败:', error)
  }
}

// 大洲选项
const continents = ref([
  { label: '全球', value: 'global' },
  { label: '亚洲', value: '亚洲' },
  { label: '欧洲', value: '欧洲' },
  { label: '北美洲', value: '北美洲' },
  { label: '南美洲', value: '南美洲' },
  { label: '非洲', value: '非洲' },
  { label: '大洋洲', value: '大洋洲' }
])

// 页面加载时恢复上次的选择
onMounted(() => {
  loadLastSelection()
})

const startGame = async () => {
  // 验证选择
  if (!selectedMode.value || !selectedRegion.value) {
    showToast('请选择游戏模式和区域', 'error')
    return
  }

  // 保存选择
  saveSelection()

  // 获取区域数据验证
  let regionCount = 0
  if (selectedRegion.value === 'global') {
    regionCount = 100 // 全球模式假设有足够的国家
  } else {
    try {
      const regionFlags = getFlagsByContinent(selectedRegion.value)
      regionCount = regionFlags.length
    } catch (error) {
      showToast('获取区域数据失败', 'error')
      return
    }
  }

  if (regionCount === 0) {
    showToast('所选区域没有数据', 'error')
    return
  }

  // 跳转到游戏页面并传递参数
  uni.navigateTo({
    url: `/pages/flag-game/index?mode=${selectedMode.value}&region=${selectedRegion.value}`
  })
}
</script>

<style scoped>
.game-home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx 20rpx;
}

.game-header {
  text-align: center;
  margin-bottom: 60rpx;
  padding-top: 40rpx;
}

.game-title {
  font-size: 60rpx;
  font-weight: bold;
  color: #fff;
  display: block;
  margin-bottom: 20rpx;
  text-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.3);
}

.game-subtitle {
  font-size: 32rpx;
  color: rgba(255, 255, 255, 0.9);
  display: block;
}

.game-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 30rpx;
  padding: 50rpx 40rpx;
  margin-bottom: 40rpx;
  backdrop-filter: blur(20rpx);
}

.selection-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 30rpx;
  text-align: center;
}

.mode-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30rpx;
  margin-bottom: 50rpx;
}

.mode-card {
  border: 3rpx solid #e0e0e0;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  text-align: center;
  transition: all 0.3s ease;
  background: #fff;
}

.mode-card.selected {
  border-color: #007AFF;
  background: linear-gradient(135deg, #007AFF, #00C6FF);
  color: #fff;
  transform: translateY(-4rpx);
  box-shadow: 0 12rpx 24rpx rgba(0, 123, 255, 0.3);
}

.mode-card-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 20rpx;
}

.mode-card-title {
  font-size: 32rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 15rpx;
}

.mode-card-desc {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
  line-height: 1.4;
}

.region-selection {
  margin-bottom: 50rpx;
}

.region-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
}

.region-option {
  border: 2rpx solid #e0e0e0;
  border-radius: 15rpx;
  padding: 25rpx 15rpx;
  text-align: center;
  transition: all 0.3s ease;
  background: #fff;
  min-height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.region-option.selected {
  border-color: #007AFF;
  background: #007AFF;
  color: #fff;
  transform: translateY(-2rpx);
  box-shadow: 0 8rpx 16rpx rgba(0, 123, 255, 0.2);
}

.region-text {
  font-size: 28rpx;
  font-weight: 500;
}

.game-info-section {
  border-top: 2rpx solid #f0f0f0;
  padding-top: 30rpx;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  padding: 15rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-icon {
  font-size: 32rpx;
  margin-right: 15rpx;
}

.info-text {
  font-size: 28rpx;
  color: #666;
}

.game-actions {
  text-align: center;
}

.start-btn {
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: #fff;
  border: none;
  border-radius: 60rpx;
  padding: 35rpx 80rpx;
  font-size: 36rpx;
  font-weight: bold;
  box-shadow: 0 8rpx 20rpx rgba(255, 107, 107, 0.3);
  transition: all 0.3s ease;
}

.start-btn:active {
  transform: translateY(2rpx);
  box-shadow: 0 4rpx 10rpx rgba(255, 107, 107, 0.3);
}
</style>