<template>
  <view v-if="visible" class="modal-overlay" @click="onCancel">
    <view class="modal-content" @click.stop>
      <view class="modal-header">
        <text class="modal-title">{{ modalTitle }}</text>
        <text class="close-btn" @click="onCancel">×</text>
      </view>

      <view class="modal-body">
        <view class="auth-info">
          <image src="/static/wechat-logo.jpeg" class="wechat-logo" />
          <text class="auth-desc">{{ authDescription }}</text>
        </view>

        <view class="auth-actions">
          <button class="auth-btn primary" @click="onAuth">
            {{ authButtonText }}
          </button>
          <button
            v-if="mode === 'login'"
            class="auth-btn secondary"
            @click="onGuestContinue"
          >
            游客浏览
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "AuthModal",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    mode: {
      type: String,
      default: "login", // 'login' | 'guest'
    },
  },
  computed: {
    modalTitle() {
      return this.mode === "login" ? "微信授权登录" : "授权确认";
    },
    authDescription() {
      return this.mode === "login"
        ? "登录后可享受个性化服务，保存订单历史"
        : "需要获取您的微信信息以提供更好的服务";
    },
    authButtonText() {
      return this.mode === "login" ? "微信授权登录" : "确认授权";
    },
  },
  methods: {
    async onAuth() {
      try {
        // 先进行微信登录获取code
        const loginRes = await uni.login({
          provider: "weixin",
        });

        console.log("微信登录结果:", loginRes);

        if (loginRes.errMsg === "login:ok") {
          // 获取用户信息
          const userRes = await uni.getUserProfile({
            desc: "用于完善用户资料",
          });

          console.log("获取用户信息结果:", userRes);

          if (userRes.errMsg === "getUserProfile:ok") {
            // 保存用户信息到store
            const userInfo = {
              ...userRes.userInfo,
              openId: loginRes.code, // 实际项目中需要通过后端获取openId
            };

            this.$store.dispatch("user/setUserInfo", userInfo);

            uni.showToast({
              title: "登录成功",
              icon: "success",
            });

            this.$emit("auth-success", userInfo);
          } else {
            throw new Error("获取用户信息失败");
          }
        } else {
          throw new Error("微信登录失败");
        }
      } catch (error) {
        console.error("授权失败:", error);

        // 处理用户拒绝授权的情况
        if (error.errMsg && error.errMsg.includes("deny")) {
          uni.showToast({
            title: "用户拒绝授权",
            icon: "none",
          });
        } else {
          uni.showToast({
            title: "授权失败，请重试",
            icon: "none",
          });
        }

        this.$emit("auth-cancel", error);
      }
    },
    onCancel() {
      this.$emit("auth-cancel");
    },
    onGuestContinue() {
      this.$emit("guest-continue");
    },
  },
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: #fff;
  border-radius: 20rpx;
  width: 600rpx;
  max-width: 90%;
}

.modal-header {
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
}

.close-btn {
  font-size: 40rpx;
  color: #999;
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-body {
  padding: 40rpx 30rpx;
}

.auth-info {
  text-align: center;
  margin-bottom: 60rpx;
}

.wechat-logo {
  width: 120rpx;
  height: 120rpx;
  margin-bottom: 30rpx;
}

.auth-desc {
  font-size: 28rpx;
  color: #666;
  line-height: 1.5;
}

.auth-actions {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.auth-btn {
  padding: 20rpx;
  border-radius: 10rpx;
  font-size: 28rpx;
  border: none;
}

.auth-btn.primary {
  background-color: #07c160;
  color: #fff;
}

.auth-btn.secondary {
  background-color: #f5f5f5;
  color: #333;
}
</style>
