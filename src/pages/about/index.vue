<template>
  <view class="flag-library-container">
    <!-- 搜索栏 -->
    <view class="search-section">
      <view class="search-bar">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜索国家名称或首都"
          class="search-input"
          @input="handleSearch"
        />
        <view class="search-icon">🔍</view>
      </view>
    </view>

    <!-- 搜索结果 -->
    <view v-if="searchQuery && searchResults.length > 0" class="search-results">
      <view class="section-title">搜索结果</view>
      <view class="flag-grid">
        <view
          v-for="flag in searchResults"
          :key="flag.id"
          class="flag-item"
          @click="goToDetail(flag)"
        >
          <image
            :src="`/static/flags/${flag.filename}`"
            class="flag-image"
            mode="aspectFit"
            @error="handleImageError"
          />
          <text class="flag-name">{{ flag.name }}</text>
        </view>
      </view>
    </view>

    <!-- 按大洲分组显示 -->
    <view v-if="!searchQuery" class="continent-sections">
      <view
        v-for="continent in continentFlags"
        :key="continent.name"
        class="continent-section"
      >
        <view class="continent-header">
          <text class="continent-name">{{ continent.name }}</text>
          <text class="continent-count">{{ continent.flags.length }}个国家</text>
        </view>

        <view class="flag-grid">
          <view
            v-for="flag in continent.flags"
            :key="flag.id"
            class="flag-item"
            @click="goToDetail(flag)"
          >
            <image
              :src="`/static/flags/${flag.filename}`"
              class="flag-image"
              mode="aspectFit"
              @error="handleImageError"
            />
            <text class="flag-name">{{ flag.name }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 无搜索结果 -->
    <view v-if="searchQuery && searchResults.length === 0" class="no-results">
      <text class="no-results-text">没有找到相关国家</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getAllFlags, type FlagData } from '@/data/flags'

// 搜索相关
const searchQuery = ref('')
const searchResults = ref<FlagData[]>([])

// 所有国旗数据
const allFlags = ref<FlagData[]>([])

// 大洲列表
const continentOrder = ['亚洲', '欧洲', '北美洲', '南美洲', '非洲', '大洋洲']

// 按大洲分组的国旗
const continentFlags = computed(() => {
  const grouped = continentOrder.map(continent => ({
    name: continent,
    flags: allFlags.value.filter(flag => flag.continent === continent)
  })).filter(group => group.flags.length > 0)

  return grouped
})

// 生命周期
onMounted(() => {
  loadAllFlags()
})

// 方法
const loadAllFlags = () => {
  allFlags.value = getAllFlags()
}

const handleSearch = () => {
  if (!searchQuery.value.trim()) {
    searchResults.value = []
    return
  }

  const query = searchQuery.value.toLowerCase().trim()
  searchResults.value = allFlags.value.filter(flag =>
    flag.name.toLowerCase().includes(query) ||
    flag.englishName.toLowerCase().includes(query) ||
    flag.capital.toLowerCase().includes(query)
  )
}

const goToDetail = (flag: FlagData) => {
  uni.navigateTo({
    url: `/pages/flag-detail/index?id=${flag.id}`
  })
}

const handleImageError = () => {
  console.log('图片加载失败')
}
</script>

<style scoped>
.flag-library-container {
  min-height: 100vh;
  background: #f8f8f8;
  padding: 20rpx;
}

/* 搜索栏 */
.search-section {
  margin-bottom: 30rpx;
}

.search-bar {
  position: relative;
  background: #fff;
  border-radius: 50rpx;
  padding: 20rpx 60rpx 20rpx 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.search-input {
  width: 100%;
  height: 60rpx;
  font-size: 28rpx;
  border: none;
  outline: none;
  background: transparent;
}

.search-icon {
  position: absolute;
  right: 30rpx;
  top: 50%;
  transform: translateY(-50%);
  font-size: 32rpx;
  color: #999;
}

/* 搜索结果 */
.search-results {
  margin-bottom: 30rpx;
}

/* 大洲分组 */
.continent-sections {
  margin-bottom: 30rpx;
}

.continent-section {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
}

.continent-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 2rpx solid #f0f0f0;
}

.continent-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.continent-count {
  font-size: 24rpx;
  color: #999;
  background: #f0f0f0;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
}

/* 国旗网格 */
.flag-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
}

.flag-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
  background: #f8f8f8;
  border-radius: 15rpx;
  transition: all 0.3s;
}

.flag-item:active {
  transform: scale(0.95);
  background: #e8e8e8;
}

.flag-image {
  width: 80rpx;
  height: 60rpx;
  border-radius: 8rpx;
  margin-bottom: 10rpx;
  object-fit: cover;
}

.flag-name {
  font-size: 20rpx;
  color: #333;
  text-align: center;
  line-height: 1.2;
  word-break: break-word;
  overflow-wrap: break-word;
}

/* 标题 */
.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding: 0 10rpx;
}

/* 无搜索结果 */
.no-results {
  text-align: center;
  padding: 100rpx 0;
}

.no-results-text {
  font-size: 28rpx;
  color: #999;
}
</style>