<template>
  <view class="game-container">
    <!-- 游戏状态栏 -->
    <view class="game-header">
      <view class="game-info">
        <view class="info-item">
          <text class="info-label">得分</text>
          <text class="info-value">{{ score }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">题目</text>
          <text class="info-value">{{ currentQuestion + 1 }}/{{ totalQuestions }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">错误</text>
          <text class="info-value">{{ wrongCount }}/3</text>
        </view>
      </view>
    </view>

    <!-- 游戏区域 -->
    <view v-if="gameState === 'playing'" class="game-area">
      <!-- 看图识国模式 -->
      <view v-if="gameMode === 'name'" class="flag-mode">
        <view class="flag-display">
          <image
            :src="`/static/flags/${currentFlag?.filename}`"
            class="flag-image"
            mode="aspectFit"
            @error="handleImageError"
          />
        </view>

        <view class="question">
          <text class="question-text">这是哪个国家的国旗？</text>
        </view>

        <view class="options">
          <button
            v-for="(option, index) in currentOptions"
            :key="index"
            :class="['option-btn', getOptionClass(index)]"
            @click="selectAnswer(index)"
            :disabled="answered"
          >
            <text class="option-text">{{ option.name }}</text>
          </button>
        </view>
      </view>

      <!-- 看名识旗模式 -->
      <view v-if="gameMode === 'flag'" class="name-mode">
        <view class="flag-name">
          <text class="name-text">{{ currentFlag?.name }}</text>
          <text class="name-english">{{ currentFlag?.englishName }}</text>
        </view>

        <view class="question">
          <text class="question-text">请选择正确的国旗</text>
        </view>

        <view class="flag-options">
          <view
            v-for="(option, index) in currentFlagOptions"
            :key="index"
            :class="['flag-option', getFlagOptionClass(index)]"
            @click="selectFlagAnswer(index)"
          >
            <image
              :src="`/static/flags/${option.filename}`"
              class="flag-option-image"
              mode="aspectFit"
              @error="handleImageError"
            />
          </view>
        </view>
      </view>
    </view>

    <!-- 结果显示 -->
    <view v-if="gameState === 'result'" class="result-area">
      <view class="result-header">
        <text class="result-title">游戏结束！</text>
        <text class="result-score">最终得分: {{ score }}</text>
      </view>

      <view class="result-details">
        <view class="detail-item">
          <text class="detail-label">正确答案:</text>
          <text class="detail-value">{{ correctCount }}</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">错误答案:</text>
          <text class="detail-value">{{ wrongCount }}</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">正确率:</text>
          <text class="detail-value">{{ accuracy }}%</text>
        </view>
      </view>

      <view class="result-actions">
        <button class="action-btn primary" @click="restartGame">再玩一次</button>
        <button class="action-btn secondary" @click="backToHome">返回首页</button>
      </view>
    </view>

    <!-- 开始界面 -->
    <view v-if="gameState === 'start'" class="start-area">
      <view class="start-header">
        <text class="start-title">国旗问答游戏</text>
        <text class="start-subtitle">测试你的国旗知识！</text>
      </view>

      <view class="start-content">
        <view class="mode-selection">
          <text class="selection-title">选择游戏模式</text>
          <view class="mode-cards">
            <view
              :class="['mode-card', selectedMode === 'name' ? 'selected' : '']"
              @click="selectedMode = 'name'"
            >
              <text class="mode-card-icon">🏁</text>
              <text class="mode-card-title">看图识国</text>
              <text class="mode-card-desc">根据国旗选择国家名称</text>
            </view>
            <view
              :class="['mode-card', selectedMode === 'flag' ? 'selected' : '']"
              @click="selectedMode = 'flag'"
            >
              <text class="mode-card-icon">🏆</text>
              <text class="mode-card-title">看名识旗</text>
              <text class="mode-card-desc">根据国家名称选择国旗</text>
            </view>
          </view>
        </view>

        <view class="region-selection">
          <text class="selection-title">选择区域</text>
          <view class="region-options">
            <button
              v-for="continent in continents"
              :key="continent.value"
              :class="['region-btn', selectedRegion === continent.value ? 'selected' : '']"
              @click="selectedRegion = continent.value"
            >
              {{ continent.label }}
            </button>
          </view>
        </view>
      </view>

      <view class="start-actions">
        <button class="start-btn" @click="startGame">开始游戏</button>
      </view>
    </view>

    <!-- 加载组件 -->
    <Loading :visible="loading" text="加载中..." />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getRandomFlags, getFlagById, getFlagsByContinent, type FlagData } from '@/data/flags'
import { showToast } from '@/utils'
import Loading from '@/components/Loading.vue'

// 游戏状态
const gameState = ref<'start' | 'playing' | 'result'>('start')
const gameMode = ref<'name' | 'flag'>('name')
const selectedMode = ref<'name' | 'flag'>('name')
const selectedRegion = ref<string>('global')

// 游戏数据
const currentQuestion = ref(0)
const score = ref(0)
const correctCount = ref(0)
const wrongCount = ref(0)

// 当前题目
const currentFlag = ref<FlagData | null>(null)
const currentOptions = ref<FlagData[]>([])
const currentFlagOptions = ref<FlagData[]>([])
const answered = ref(false)
const selectedAnswer = ref<number | null>(null)
const correctAnswer = ref<number>(0)

// 已使用的题目
const usedQuestions = ref<number[]>([])
const regionFlags = ref<FlagData[]>([])

// 加载状态
const loading = ref(false)

// 计算属性
const continents = ref([
  { label: '全球', value: 'global' },
  { label: '亚洲', value: '亚洲' },
  { label: '欧洲', value: '欧洲' },
  { label: '北美洲', value: '北美洲' },
  { label: '南美洲', value: '南美洲' },
  { label: '非洲', value: '非洲' },
  { label: '大洋洲', value: '大洋洲' }
])

const totalQuestions = computed(() => {
  return regionFlags.value.length
})

const accuracy = computed(() => {
  const total = correctCount.value + wrongCount.value
  return total > 0 ? Math.round((correctCount.value / total) * 100) : 0
})

// 生命周期
onMounted(() => {
  // 从URL参数中获取游戏模式和区域
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const options = currentPage.options

  if (options.mode) {
    selectedMode.value = options.mode as 'name' | 'flag'
  }
  if (options.region) {
    selectedRegion.value = options.region
  }

  // 如果有参数，直接开始游戏
  if (options.mode && options.region) {
    setTimeout(() => {
      startGame()
    }, 500)
  }
})

onUnmounted(() => {
  // 清理工作
})

// 方法
const setGameMode = (mode: 'name' | 'flag') => {
  gameMode.value = mode
}

const startGame = () => {
  gameState.value = 'playing'
  gameMode.value = selectedMode.value
  currentQuestion.value = 0
  score.value = 0
  correctCount.value = 0
  wrongCount.value = 0
  usedQuestions.value = []

  // 获取所选区域的国旗数据
  if (selectedRegion.value === 'global') {
    regionFlags.value = getRandomFlags(1000) // 获取大量国旗用于随机出题
  } else {
    regionFlags.value = getFlagsByContinent(selectedRegion.value)
  }

  loadNextQuestion()
}

const loadNextQuestion = () => {
  // 检查游戏结束条件
  if (wrongCount.value >= 3 || usedQuestions.value.length >= regionFlags.value.length) {
    endGame()
    return
  }

  loading.value = true
  answered.value = false
  selectedAnswer.value = null

  // 获取未使用的随机国旗
  const availableFlags = regionFlags.value.filter(flag => !usedQuestions.value.includes(flag.id))
  if (availableFlags.length === 0) {
    endGame()
    return
  }

  const randomIndex = Math.floor(Math.random() * availableFlags.length)
  currentFlag.value = availableFlags[randomIndex]
  usedQuestions.value.push(currentFlag.value.id)

  if (gameMode.value === 'name') {
    // 看图识国模式：生成3个错误选项，确保总共4个选项
    let wrongFlags = getRandomFlags(10).filter(flag =>
      flag.id !== currentFlag.value?.id &&
      (selectedRegion.value === 'global' || flag.continent === selectedRegion.value)
    )

    // 如果过滤后的选项不足3个，获取更多
    while (wrongFlags.length < 3 && wrongFlags.length < regionFlags.value.length - 1) {
      const moreFlags = getRandomFlags(10).filter(flag =>
        flag.id !== currentFlag.value?.id &&
        (selectedRegion.value === 'global' || flag.continent === selectedRegion.value) &&
        !wrongFlags.some(wf => wf.id === flag.id)
      )
      wrongFlags = [...wrongFlags, ...moreFlags]
    }

    // 取前3个错误选项
    wrongFlags = wrongFlags.slice(0, 3)
    currentOptions.value = [currentFlag.value, ...wrongFlags].sort(() => Math.random() - 0.5)
    correctAnswer.value = currentOptions.value.findIndex(flag => flag.id === currentFlag.value?.id)
  } else {
    // 看名识旗模式：生成3个错误国旗选项，确保总共4个选项
    let wrongFlags = getRandomFlags(10).filter(flag =>
      flag.id !== currentFlag.value?.id &&
      (selectedRegion.value === 'global' || flag.continent === selectedRegion.value)
    )

    // 如果过滤后的选项不足3个，获取更多
    while (wrongFlags.length < 3 && wrongFlags.length < regionFlags.value.length - 1) {
      const moreFlags = getRandomFlags(10).filter(flag =>
        flag.id !== currentFlag.value?.id &&
        (selectedRegion.value === 'global' || flag.continent === selectedRegion.value) &&
        !wrongFlags.some(wf => wf.id === flag.id)
      )
      wrongFlags = [...wrongFlags, ...moreFlags]
    }

    // 取前3个错误选项
    wrongFlags = wrongFlags.slice(0, 3)
    currentFlagOptions.value = [currentFlag.value, ...wrongFlags].sort(() => Math.random() - 0.5)
    correctAnswer.value = currentFlagOptions.value.findIndex(flag => flag.id === currentFlag.value?.id)
  }

  loading.value = false
}

const selectAnswer = (index: number) => {
  if (answered.value) return

  answered.value = true
  selectedAnswer.value = index

  if (index === correctAnswer.value) {
    score.value += 10
    correctCount.value++
    showToast('正确！', 'success')
  } else {
    wrongCount.value++
    showToast(`错误！正确答案是：${currentOptions.value[correctAnswer.value].name}`, 'error')
  }

  setTimeout(() => {
    if (wrongCount.value >= 3) {
      endGame()
    } else {
      currentQuestion.value++
      loadNextQuestion()
    }
  }, 2000)
}

const selectFlagAnswer = (index: number) => {
  if (answered.value) return

  answered.value = true
  selectedAnswer.value = index

  if (index === correctAnswer.value) {
    score.value += 10
    correctCount.value++
    showToast('正确！', 'success')
  } else {
    wrongCount.value++
    showToast(`错误！正确答案是：${currentFlagOptions.value[correctAnswer.value].name}`, 'error')
  }

  setTimeout(() => {
    if (wrongCount.value >= 3) {
      endGame()
    } else {
      currentQuestion.value++
      loadNextQuestion()
    }
  }, 2000)
}

const getOptionClass = (index: number): string => {
  if (!answered.value) return 'option-normal'

  if (index === correctAnswer.value) return 'option-correct'
  if (index === selectedAnswer.value) return 'option-wrong'
  return 'option-normal'
}

const getFlagOptionClass = (index: number): string => {
  if (!answered.value) return 'flag-option-normal'

  if (index === correctAnswer.value) return 'flag-option-correct'
  if (index === selectedAnswer.value) return 'flag-option-wrong'
  return 'flag-option-normal'
}

const endGame = () => {
  gameState.value = 'result'
}

const restartGame = () => {
  // 重置游戏状态
  currentQuestion.value = 0
  score.value = 0
  correctCount.value = 0
  wrongCount.value = 0
  usedQuestions.value = []
  answered.value = false
  selectedAnswer.value = null

  // 直接开始游戏，跳过开始界面
  gameState.value = 'playing'
  loadNextQuestion()
}

const backToHome = () => {
  uni.redirectTo({
    url: '/pages/index/index'
  })
}

const handleImageError = () => {
  console.log('图片加载失败')
}
</script>

<style scoped>
.game-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20rpx;
}

/* 游戏头部 */
.game-header {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  backdrop-filter: blur(10rpx);
}

.game-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30rpx;
}

.info-item {
  text-align: center;
}

.info-label {
  font-size: 24rpx;
  color: #666;
  display: block;
  margin-bottom: 10rpx;
}

.info-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.game-mode {
  display: flex;
  gap: 20rpx;
}

.mode-btn {
  flex: 1;
  padding: 20rpx;
  border: 2rpx solid #ddd;
  border-radius: 15rpx;
  background: white;
  font-size: 28rpx;
  transition: all 0.3s;
}

.mode-btn.active {
  background: #007AFF;
  color: white;
  border-color: #007AFF;
}

/* 游戏区域 */
.game-area {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20rpx;
  padding: 40rpx;
  backdrop-filter: blur(10rpx);
}

/* 看图识国模式 */
.flag-display {
  text-align: center;
  margin-bottom: 40rpx;
}

.flag-image {
  width: 300rpx;
  height: 200rpx;
  border-radius: 15rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.2);
}

.question {
  text-align: center;
  margin-bottom: 40rpx;
}

.question-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.options {
  display: grid;
  grid-template-columns: repeat(2, 280rpx);
  gap: 20rpx;
  justify-content: center;
}

.option-btn {
  width: 280rpx;
  padding: 25rpx 20rpx;
  border: 2rpx solid #ddd;
  border-radius: 15rpx;
  background: white;
  transition: all 0.3s;
  min-height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-sizing: border-box;
}

.option-btn:disabled {
  opacity: 0.7;
}

.option-normal {
  border-color: #ddd;
  background: white;
}

.option-correct {
  border-color: #4CD964;
  background: #4CD964;
  color: white;
}

.option-wrong {
  border-color: #DD524D;
  background: #DD524D;
  color: white;
}

.option-text {
  font-size: 32rpx;
  font-weight: 500;
  line-height: 1.3;
  word-break: break-word;
  overflow-wrap: break-word;
  width: 100%;
  text-align: center;
}

/* 看名识旗模式 */
.flag-name {
  text-align: center;
  margin-bottom: 40rpx;
}

.name-text {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.name-english {
  font-size: 28rpx;
  color: #666;
  display: block;
}

.flag-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.flag-option {
  aspect-ratio: 3/2;
  border: 3rpx solid #ddd;
  border-radius: 15rpx;
  overflow: hidden;
  background: white;
  transition: all 0.3s;
}

.flag-option-normal {
  border-color: #ddd;
  background: white;
}

.flag-option-correct {
  border-color: #4CD964;
  background: #4CD964;
}

.flag-option-wrong {
  border-color: #DD524D;
  background: #DD524D;
}

.flag-option-image {
  width: 100%;
  height: 100%;
}

/* 开始界面 */
.start-area {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20rpx;
  padding: 40rpx;
  backdrop-filter: blur(10rpx);
}

.start-header {
  text-align: center;
  margin-bottom: 40rpx;
}

.start-title {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.start-subtitle {
  font-size: 28rpx;
  color: #666;
  display: block;
}

.selection-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 30rpx;
}

.mode-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.mode-card {
  border: 2rpx solid #ddd;
  border-radius: 15rpx;
  padding: 30rpx;
  text-align: center;
  transition: all 0.3s;
}

.mode-card.selected {
  border-color: #007AFF;
  background: #007AFF;
  color: white;
}

.mode-card-icon {
  font-size: 60rpx;
  display: block;
  margin-bottom: 20rpx;
}

.mode-card-title {
  font-size: 32rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 10rpx;
}

.mode-card-desc {
  font-size: 24rpx;
  opacity: 0.8;
  display: block;
}

.region-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15rpx;
}

.region-btn {
  padding: 25rpx;
  border: 2rpx solid #ddd;
  border-radius: 15rpx;
  background: white;
  font-size: 28rpx;
  transition: all 0.3s;
}

.region-btn.selected {
  border-color: #007AFF;
  background: #007AFF;
  color: white;
}

.start-actions {
  margin-top: 40rpx;
}

.start-btn {
  width: 100%;
  padding: 30rpx;
  background: linear-gradient(45deg, #007AFF, #00C6FF);
  color: white;
  border: none;
  border-radius: 50rpx;
  font-size: 36rpx;
  font-weight: bold;
}

/* 结果界面 */
.result-area {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20rpx;
  padding: 40rpx;
  backdrop-filter: blur(10rpx);
  text-align: center;
}

.result-header {
  margin-bottom: 40rpx;
}

.result-title {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.result-score {
  font-size: 36rpx;
  color: #007AFF;
  font-weight: bold;
}

.result-details {
  margin-bottom: 40rpx;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #eee;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 28rpx;
  color: #666;
}

.detail-value {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.result-actions {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  flex: 1;
  padding: 25rpx;
  border: none;
  border-radius: 50rpx;
  font-size: 28rpx;
  font-weight: bold;
}

.action-btn.primary {
  background: linear-gradient(45deg, #007AFF, #00C6FF);
  color: white;
}

.action-btn.secondary {
  background: #f0f0f0;
  color: #333;
}
</style>