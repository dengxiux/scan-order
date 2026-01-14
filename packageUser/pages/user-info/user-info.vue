<template>
  <view class="container">
    <view class="user-info-card">
      <view class="avatar-section">
        <image :src="userInfo.avatarUrl" class="avatar" />
        <button class="change-avatar-btn" @click="changeAvatar">
          更换头像
        </button>
      </view>

      <view class="info-section">
        <view class="info-item">
          <text class="info-label">昵称</text>
          <view class="info-value-wrapper">
            <text class="info-value">{{ userInfo.nickName }}</text>
            <text class="edit-btn" @click="editNickname">编辑</text>
          </view>
        </view>

        <view class="info-item">
          <text class="info-label">手机号</text>
          <view class="info-value-wrapper">
            <text class="info-value">{{ userInfo.phone || "未绑定" }}</text>
            <text class="edit-btn" @click="bindPhone">{{
              userInfo.phone ? "更换" : "绑定"
            }}</text>
          </view>
        </view>

        <view class="info-item">
          <text class="info-label">注册时间</text>
          <text class="info-value">{{ formatDate(userInfo.createTime) }}</text>
        </view>
      </view>
    </view>

    <view class="settings-card">
      <view class="card-title">账户设置</view>
      <view class="setting-item" @click="clearCache">
        <text class="setting-label">清除缓存</text>
        <text class="setting-arrow">></text>
      </view>
      <view class="setting-item" @click="about">
        <text class="setting-label">关于我们</text>
        <text class="setting-arrow">></text>
      </view>
      <view class="setting-item" @click="feedback">
        <text class="setting-label">意见反馈</text>
        <text class="setting-arrow">></text>
      </view>
    </view>

    <button class="logout-btn" @click="logout">退出登录</button>
  </view>
</template>

<script>
import { mapState, mapActions } from "vuex";

export default {
  computed: {
    ...mapState("user", ["userInfo", "isLoggedIn"]),
  },
  onLoad() {
    if (!this.isLoggedIn) {
      uni.showToast({
        title: "请先登录",
        icon: "none",
      });
      setTimeout(() => {
        uni.navigateBack();
      }, 1500);
    }
  },
  methods: {
    ...mapActions("user", ["logout"]),
    changeAvatar() {
      uni.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          // 这里应该上传图片到服务器
          uni.showToast({
            title: "功能开发中",
            icon: "none",
          });
        },
      });
    },
    editNickname() {
      uni.showModal({
        title: "修改昵称",
        editable: true,
        placeholderText: "请输入新昵称",
        success: (res) => {
          if (res.confirm && res.content) {
            // 更新昵称
            uni.showToast({
              title: "功能开发中",
              icon: "none",
            });
          }
        },
      });
    },
    bindPhone() {
      uni.showToast({
        title: "功能开发中",
        icon: "none",
      });
    },
    clearCache() {
      uni.showModal({
        title: "清除缓存",
        content: "确定要清除所有缓存数据吗？",
        success: (res) => {
          if (res.confirm) {
            try {
              uni.clearStorageSync();
              uni.showToast({
                title: "缓存已清除",
                icon: "success",
              });
            } catch (error) {
              uni.showToast({
                title: "清除失败",
                icon: "none",
              });
            }
          }
        },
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

        setTimeout(() => {
          uni.switchTab({
            url: "/pages/index/index",
          });
        }, 1500);
      }
    },
    formatDate(date) {
      if (!date) return "未知";
      const d = new Date(date);
      return `${d.getFullYear()}-${(d.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`;
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding: 20rpx;
}

.user-info-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 20rpx;
}

.avatar-section {
  text-align: center;
  margin-bottom: 40rpx;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 80rpx;
  margin-bottom: 20rpx;
}

.change-avatar-btn {
  background-color: #007aff;
  color: #fff;
  border-radius: 30rpx;
  padding: 15rpx 30rpx;
  font-size: 26rpx;
}

.info-section {
  border-top: 1rpx solid #f5f5f5;
  padding-top: 30rpx;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-label {
  font-size: 28rpx;
  color: #333;
}

.info-value-wrapper {
  display: flex;
  align-items: center;
}

.info-value {
  font-size: 28rpx;
  color: #666;
  margin-right: 20rpx;
}

.edit-btn {
  font-size: 26rpx;
  color: #007aff;
}

.settings-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: bold;
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
  font-size: 28rpx;
  color: #333;
}

.setting-arrow {
  font-size: 24rpx;
  color: #999;
}

.logout-btn {
  width: 100%;
  background-color: #ff4757;
  color: #fff;
  border-radius: 20rpx;
  padding: 25rpx;
  font-size: 30rpx;
  font-weight: bold;
}
</style>
