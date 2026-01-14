<template>
  <view v-if="visible" class="loading-container">
    <!-- 骨架屏 -->
    <view v-if="type === 'skeleton'" class="skeleton-container">
      <view class="skeleton-item" v-for="n in 3" :key="n">
        <view class="skeleton-image"></view>
        <view class="skeleton-content">
          <view class="skeleton-line long"></view>
          <view class="skeleton-line short"></view>
          <view class="skeleton-line medium"></view>
        </view>
      </view>
    </view>

    <!-- 转圈加载 -->
    <view v-else-if="type === 'spinner'" class="spinner-container">
      <view class="spinner"></view>
      <text v-if="text" class="loading-text">{{ text }}</text>
    </view>

    <!-- 点点加载 -->
    <view v-else-if="type === 'dots'" class="dots-container">
      <view class="dot" v-for="n in 3" :key="n"></view>
      <text v-if="text" class="loading-text">{{ text }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: "LoadingState",
  props: {
    type: {
      type: String,
      default: "spinner", // 'skeleton' | 'spinner' | 'dots'
    },
    text: {
      type: String,
      default: "",
    },
    visible: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.loading-container {
  padding: 40rpx;
}

/* 骨架屏样式 */
.skeleton-container {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.skeleton-item {
  display: flex;
  align-items: flex-start;
  gap: 20rpx;
}

.skeleton-image {
  width: 120rpx;
  height: 120rpx;
  background-color: #f5f5f5;
  border-radius: 10rpx;
  animation: skeleton-loading 1.5s ease-in-out infinite;
}

.skeleton-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.skeleton-line {
  height: 30rpx;
  background-color: #f5f5f5;
  border-radius: 15rpx;
  animation: skeleton-loading 1.5s ease-in-out infinite;
}

.skeleton-line.long {
  width: 80%;
}

.skeleton-line.medium {
  width: 60%;
}

.skeleton-line.short {
  width: 40%;
}

@keyframes skeleton-loading {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
}

/* 转圈加载样式 */
.spinner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 40rpx;
}

.spinner {
  width: 60rpx;
  height: 60rpx;
  border: 4rpx solid #f5f5f5;
  border-top: 4rpx solid #007aff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* 点点加载样式 */
.dots-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 40rpx;
}

.dots-container > view:first-child {
  display: flex;
  gap: 10rpx;
  margin-bottom: 30rpx;
}

.dot {
  width: 16rpx;
  height: 16rpx;
  background-color: #007aff;
  border-radius: 50%;
  animation: dot-bounce 1.4s ease-in-out infinite both;
}

.dot:nth-child(1) {
  animation-delay: -0.32s;
}
.dot:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes dot-bounce {
  0%,
  80%,
  100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

.loading-text {
  font-size: 28rpx;
  color: #666;
  margin-top: 30rpx;
}
</style>
