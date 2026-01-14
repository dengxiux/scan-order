<template>
  <view class="container">
    <view v-if="isLoggedIn" class="profile-content">
      <view class="user-info">
        <image :src="userInfo.avatarUrl" class="avatar" />
        <text class="nickname">{{ userInfo.nickName }}</text>
      </view>

      <view class="menu-list">
        <view class="menu-item" @click="viewOrders">
          <text class="menu-text">订单历史</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="editUserInfo">
          <text class="menu-text">个人信息</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="viewFavorites">
          <text class="menu-text">收藏商品</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="about">
          <text class="menu-text">关于我们</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="feedback">
          <text class="menu-text">意见反馈</text>
          <text class="menu-arrow">></text>
        </view>
        <view class="menu-item" @click="logout">
          <text class="menu-text">退出登录</text>
          <text class="menu-arrow">></text>
        </view>
      </view>
    </view>

    <view v-else class="login-content">
      <view class="login-info">
        <text class="login-title">欢迎使用扫码点餐</text>
        <text class="login-desc">登录后可享受更多服务</text>
      </view>
      <button class="login-btn" @click="showAuthModal">微信授权登录</button>
    </view>

    <auth-modal
      :visible="authModalVisible"
      mode="login"
      @auth-success="onAuthSuccess"
      @auth-cancel="onAuthCancel"
      @guest-continue="onGuestContinue"
    />
  </view>
</template>

<script>
import AuthModal from "@/components/auth-modal/AuthModal.vue";
import { mapState, mapActions } from "vuex";

export default {
  components: {
    AuthModal,
  },
  data() {
    return {
      authModalVisible: false,
    };
  },
  computed: {
    ...mapState("user", ["isLoggedIn", "userInfo"]),
  },
  methods: {
    ...mapActions("user", ["wxLogin", "logout"]),
    showAuthModal() {
      this.authModalVisible = true;
    },
    onAuthSuccess() {
      this.authModalVisible = false;
      uni.showToast({
        title: "登录成功",
        icon: "success",
      });
    },
    onAuthCancel() {
      this.authModalVisible = false;
    },
    onGuestContinue() {
      this.authModalVisible = false;
      uni.switchTab({
        url: "/pages/index/index",
      });
    },
    viewOrders() {
      uni.navigateTo({
        url: "/packageUser/pages/order-list/order-list",
      });
    },
    editUserInfo() {
      uni.navigateTo({
        url: "/packageUser/pages/user-info/user-info",
      });
    },
    viewFavorites() {
      uni.showToast({
        title: "功能开发中",
        icon: "none",
      });
    },
    about() {
      uni.navigateTo({
        url: "/packageOther/pages/about/about",
      });
    },
    feedback() {
      uni.navigateTo({
        url: "/packageOther/pages/feedback/feedback",
      });
    },
    async logout() {
      const result = await uni.showModal({
        title: "确认退出",
        content: "确定要退出登录吗？",
      });

      if (result.confirm) {
        this.logout();
        uni.showToast({
          title: "已退出登录",
          icon: "success",
        });
      }
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f8f8f8;
}

.profile-content {
  padding: 40rpx 20rpx;
}

.user-info {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 40rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  margin-bottom: 20rpx;
}

.nickname {
  font-size: 32rpx;
  font-weight: bold;
}

.menu-list {
  background-color: #fff;
  border-radius: 20rpx;
}

.menu-item {
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-text {
  font-size: 28rpx;
}

.menu-arrow {
  color: #999;
  font-size: 24rpx;
}

.login-content {
  padding: 100rpx 40rpx;
  text-align: center;
}

.login-info {
  margin-bottom: 80rpx;
}

.login-title {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.login-desc {
  font-size: 28rpx;
  color: #666;
  display: block;
}

.login-btn {
  background-color: #07c160;
  color: #fff;
  border-radius: 10rpx;
  padding: 20rpx 60rpx;
  font-size: 28rpx;
}
</style>
