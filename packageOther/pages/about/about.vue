<template>
  <view class="container">
    <view class="header">
      <image src="/static/logo.png" class="logo" />
      <text class="app-name">扫码点餐</text>
      <text class="version">v1.0.0</text>
    </view>

    <view class="content">
      <view class="section">
        <text class="section-title">产品介绍</text>
        <text class="section-content">
          扫码点餐是一款便捷的餐厅数字化点餐小程序，用户可以通过扫描二维码快速进入，浏览菜单，添加商品到购物车并完成订餐。我们致力于为用户提供更好的用餐体验。
        </text>
      </view>

      <view class="section">
        <text class="section-title">主要功能</text>
        <view class="feature-list">
          <view class="feature-item">
            <text class="feature-icon">🏠</text>
            <text class="feature-text">首页轮播展示特色菜品</text>
          </view>
          <view class="feature-item">
            <text class="feature-icon">📋</text>
            <text class="feature-text">商品分类浏览和搜索</text>
          </view>
          <view class="feature-item">
            <text class="feature-icon">🛒</text>
            <text class="feature-text">购物车管理和结算</text>
          </view>
          <view class="feature-item">
            <text class="feature-icon">👤</text>
            <text class="feature-text">个人中心和订单管理</text>
          </view>
        </view>
      </view>

      <view class="section">
        <text class="section-title">联系我们</text>
        <view class="contact-info">
          <view class="contact-item">
            <text class="contact-label">客服电话：</text>
            <text class="contact-value" @click="makeCall">400-123-4567</text>
          </view>
          <view class="contact-item">
            <text class="contact-label">营业时间：</text>
            <text class="contact-value">09:00 - 22:00</text>
          </view>
          <view class="contact-item">
            <text class="contact-label">官方邮箱：</text>
            <text class="contact-value">service@example.com</text>
          </view>
        </view>
      </view>

      <view class="section">
        <text class="section-title">技术支持</text>
        <text class="section-content">
          本产品基于 uni-app
          框架开发，支持多端发布。采用现代化的前端技术栈，确保应用的稳定性和用户体验。
        </text>
      </view>
    </view>

    <view class="footer">
      <text class="copyright">© 2024 扫码点餐. All rights reserved.</text>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    makeCall() {
      uni.makePhoneCall({
        phoneNumber: "400-123-4567",
        fail: () => {
          uni.showToast({
            title: "拨打失败",
            icon: "none",
          });
        },
      });
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f8f8f8;
}

.header {
  background-color: #fff;
  text-align: center;
  padding: 60rpx 40rpx;
}

.logo {
  width: 120rpx;
  height: 120rpx;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.app-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.version {
  font-size: 24rpx;
  color: #999;
}

.content {
  padding: 20rpx;
}

.section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.section-content {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.feature-item {
  display: flex;
  align-items: center;
}

.feature-icon {
  font-size: 32rpx;
  margin-right: 20rpx;
}

.feature-text {
  font-size: 28rpx;
  color: #666;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.contact-item {
  display: flex;
  align-items: center;
}

.contact-label {
  font-size: 28rpx;
  color: #666;
  min-width: 160rpx;
}

.contact-value {
  font-size: 28rpx;
  color: #333;
}

.contact-value:first-of-type {
  color: #007aff;
}

.footer {
  text-align: center;
  padding: 40rpx;
}

.copyright {
  font-size: 24rpx;
  color: #999;
}
</style>
