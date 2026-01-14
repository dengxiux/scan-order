<template>
  <view class="container">
    <view class="search-section">
      <view class="search-box">
        <input
          class="search-input"
          placeholder="搜索帮助内容"
          v-model="searchKeyword"
          @input="onSearch"
        />
        <text class="search-icon">🔍</text>
      </view>
    </view>

    <view class="help-content">
      <!-- 常见问题 -->
      <view class="help-section">
        <text class="section-title">常见问题</text>
        <view class="question-list">
          <view
            v-for="(question, index) in filteredQuestions"
            :key="index"
            class="question-item"
            @click="toggleQuestion(index)"
          >
            <view class="question-header">
              <text class="question-text">{{ question.title }}</text>
              <text
                class="question-arrow"
                :class="{ expanded: question.expanded }"
                >▼</text
              >
            </view>
            <view v-if="question.expanded" class="answer-content">
              <text class="answer-text">{{ question.answer }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 使用指南 -->
      <view class="help-section">
        <text class="section-title">使用指南</text>
        <view class="guide-list">
          <view
            v-for="(guide, index) in guides"
            :key="index"
            class="guide-item"
            @click="viewGuide(guide)"
          >
            <text class="guide-icon">{{ guide.icon }}</text>
            <view class="guide-info">
              <text class="guide-title">{{ guide.title }}</text>
              <text class="guide-desc">{{ guide.description }}</text>
            </view>
            <text class="guide-arrow">></text>
          </view>
        </view>
      </view>

      <!-- 联系客服 -->
      <view class="help-section">
        <text class="section-title">联系我们</text>
        <view class="contact-list">
          <view class="contact-item" @click="makeCall">
            <text class="contact-icon">📞</text>
            <view class="contact-info">
              <text class="contact-title">客服电话</text>
              <text class="contact-desc">400-123-4567</text>
            </view>
            <text class="contact-arrow">></text>
          </view>

          <view class="contact-item" @click="openFeedback">
            <text class="contact-icon">💬</text>
            <view class="contact-info">
              <text class="contact-title">在线反馈</text>
              <text class="contact-desc">提交问题反馈</text>
            </view>
            <text class="contact-arrow">></text>
          </view>

          <view class="contact-item" @click="copyWechat">
            <text class="contact-icon">💬</text>
            <view class="contact-info">
              <text class="contact-title">微信客服</text>
              <text class="contact-desc">scan_order_service</text>
            </view>
            <text class="contact-arrow">></text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      searchKeyword: "",
      questions: [
        {
          title: "如何扫码点餐？",
          answer:
            "1. 扫描餐桌上的二维码进入小程序\n2. 浏览菜单选择商品\n3. 添加到购物车\n4. 确认订单并支付\n5. 等待出餐",
          expanded: false,
        },
        {
          title: "支付方式有哪些？",
          answer: "目前支持微信支付，后续会增加支付宝等其他支付方式。",
          expanded: false,
        },
        {
          title: "可以修改或取消订单吗？",
          answer:
            "订单提交后30分钟内可以取消，已开始制作的订单无法取消。如需修改请联系店员。",
          expanded: false,
        },
        {
          title: "如何查看订单状态？",
          answer:
            '在"我的"页面点击"订单历史"可以查看所有订单状态，包括待支付、制作中、已完成等。',
          expanded: false,
        },
        {
          title: "忘记密码怎么办？",
          answer:
            "本小程序使用微信授权登录，无需设置密码。如果无法登录，请检查微信授权设置。",
          expanded: false,
        },
        {
          title: "商品图片与实物不符怎么办？",
          answer:
            "如果收到的商品与图片描述不符，请及时联系店员或客服，我们会为您妥善处理。",
          expanded: false,
        },
      ],
      guides: [
        {
          icon: "📱",
          title: "新手入门",
          description: "了解如何使用扫码点餐",
          content: "扫码点餐使用指南...",
        },
        {
          icon: "🛒",
          title: "购物车使用",
          description: "学习如何管理购物车",
          content: "购物车功能说明...",
        },
        {
          icon: "💳",
          title: "支付流程",
          description: "了解支付方式和流程",
          content: "支付操作指南...",
        },
        {
          icon: "📋",
          title: "订单管理",
          description: "查看和管理您的订单",
          content: "订单管理说明...",
        },
      ],
    };
  },
  computed: {
    filteredQuestions() {
      if (!this.searchKeyword) {
        return this.questions;
      }

      return this.questions.filter(
        (question) =>
          question.title.includes(this.searchKeyword) ||
          question.answer.includes(this.searchKeyword)
      );
    },
  },
  methods: {
    onSearch() {
      // 搜索逻辑已通过computed实现
    },
    toggleQuestion(index) {
      const question = this.filteredQuestions[index];
      question.expanded = !question.expanded;
      this.$forceUpdate();
    },
    viewGuide(guide) {
      uni.showModal({
        title: guide.title,
        content: guide.content,
        showCancel: false,
        confirmText: "知道了",
      });
    },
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
    openFeedback() {
      uni.navigateTo({
        url: "/packageOther/pages/feedback/feedback",
      });
    },
    copyWechat() {
      uni.setClipboardData({
        data: "scan_order_service",
        success: () => {
          uni.showToast({
            title: "微信号已复制",
            icon: "success",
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

.search-section {
  background-color: #fff;
  padding: 20rpx;
  border-bottom: 1rpx solid #e5e5e5;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  flex: 1;
  height: 70rpx;
  padding: 0 50rpx 0 20rpx;
  background-color: #f5f5f5;
  border-radius: 35rpx;
  font-size: 28rpx;
}

.search-icon {
  position: absolute;
  right: 20rpx;
  font-size: 28rpx;
  color: #999;
}

.help-content {
  padding: 20rpx;
}

.help-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
  display: block;
}

.question-list {
  display: flex;
  flex-direction: column;
}

.question-item {
  border-bottom: 1rpx solid #f5f5f5;
  padding: 25rpx 0;
}

.question-item:last-child {
  border-bottom: none;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.question-text {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}

.question-arrow {
  font-size: 20rpx;
  color: #999;
  transition: transform 0.3s;
}

.question-arrow.expanded {
  transform: rotate(180deg);
}

.answer-content {
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f5f5f5;
}

.answer-text {
  font-size: 26rpx;
  color: #666;
  line-height: 1.6;
  white-space: pre-line;
}

.guide-list,
.contact-list {
  display: flex;
  flex-direction: column;
}

.guide-item,
.contact-item {
  display: flex;
  align-items: center;
  padding: 25rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.guide-item:last-child,
.contact-item:last-child {
  border-bottom: none;
}

.guide-icon,
.contact-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.guide-info,
.contact-info {
  flex: 1;
}

.guide-title,
.contact-title {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 8rpx;
  display: block;
}

.guide-desc,
.contact-desc {
  font-size: 24rpx;
  color: #666;
}

.guide-arrow,
.contact-arrow {
  font-size: 24rpx;
  color: #999;
}
</style>
