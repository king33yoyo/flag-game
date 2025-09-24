<template>
  <view class="about-container">
    <view class="about-header">
      <view class="about-logo">
        <text class="logo-text">U</text>
      </view>
      <text class="about-title">关于uniapp脚手架</text>
      <text class="about-version">Version 1.0.1</text>
    </view>

    <view class="about-content">
      <view class="info-section">
        <view class="section-title">项目信息</view>
        <view class="info-item">
          <text class="info-label">框架：</text>
          <text class="info-value">uniapp + Vue3 + TypeScript</text>
        </view>
        <view class="info-item">
          <text class="info-label">构建工具：</text>
          <text class="info-value">Vite</text>
        </view>
        <view class="info-item">
          <text class="info-label">支持平台：</text>
          <text class="info-value">H5、小程序、App</text>
        </view>
      </view>

      <view class="info-section">
        <view class="section-title">特性</view>
        <view class="feature-list">
          <view class="feature-item">✓ 一套代码，多端运行</view>
          <view class="feature-item">✓ Vue3 Composition API</view>
          <view class="feature-item">✓ TypeScript 支持</view>
          <view class="feature-item">✓ 丰富的组件库</view>
          <view class="feature-item">✓ 强大的生态</view>
        </view>
      </view>

      <view class="info-section">
        <view class="section-title">开发团队</view>
        <view class="team-info">
          <text class="team-text">基于DCloud uniapp框架构建</text>
          <text class="team-text">致力于提供最佳的开发体验</text>
        </view>
      </view>
    </view>

    <view class="about-footer">
      <button class="contact-button" @click="handleContact">联系我们</button>
      <text class="copyright">© 2024 uniapp脚手架. All rights reserved.</text>
    </view>
  </view>
</template>

<script setup lang="ts">
const handleContact = () => {
  uni.showModal({
    title: '联系我们',
    content: '如有问题或建议，欢迎反馈！',
    showCancel: false,
    confirmText: '确定'
  })
}
</script>

<style scoped>
.about-container {
  padding: 20rpx;
  min-height: 100vh;
  background: #f8f8f8;
}

.about-header {
  text-align: center;
  padding: 40rpx 0;
  background: #fff;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
}

.about-logo {
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(45deg, #007AFF, #00C6FF);
  border-radius: 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 30rpx;
}

.logo-text {
  font-size: 60rpx;
  font-weight: bold;
  color: #fff;
}

.about-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.about-version {
  font-size: 24rpx;
  color: #999;
  display: block;
}

.about-content {
  margin-bottom: 30rpx;
}

.info-section {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
  border-bottom: 2rpx solid #f0f0f0;
  padding-bottom: 20rpx;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.info-label {
  font-size: 28rpx;
  color: #666;
  width: 150rpx;
  flex-shrink: 0;
}

.info-value {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}

.feature-list {

}

.feature-item {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 15rpx;
  padding: 10rpx 0;
}

.team-info {

}

.team-text {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 15rpx;
  line-height: 1.5;
}

.about-footer {
  text-align: center;
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
}

.contact-button {
  background: #007AFF;
  color: #fff;
  border: none;
  border-radius: 50rpx;
  padding: 20rpx 60rpx;
  font-size: 28rpx;
  margin-bottom: 20rpx;
}

.copyright {
  font-size: 24rpx;
  color: #999;
  display: block;
}
</style>