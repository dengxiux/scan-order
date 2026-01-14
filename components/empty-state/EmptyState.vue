<template>
  <view class="empty-state">
    <image :src="emptyIcon" class="empty-icon" />
    <text class="empty-title">{{ title }}</text>
    <text class="empty-description">{{ description }}</text>
    <button v-if="actionText" class="empty-action" @click="onAction">
      {{ actionText }}
    </button>
  </view>
</template>

<script>
export default {
  name: "EmptyState",
  props: {
    type: {
      type: String,
      default: "default", // 'cart' | 'category' | 'order' | 'default'
    },
    title: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    actionText: {
      type: String,
      default: "",
    },
  },
  computed: {
    emptyIcon() {
      const icons = {
        cart: "/static/empty-cart.png",
        category: "/static/empty-category.png",
        order: "/static/empty-order.png",
        default: "/static/empty-default.png",
      };
      return icons[this.type] || icons.default;
    },
  },
  methods: {
    onAction() {
      this.$emit("action-click");
    },
  },
};
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 40rpx;
  text-align: center;
}

.empty-icon {
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 40rpx;
  opacity: 0.6;
}

.empty-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.empty-description {
  font-size: 28rpx;
  color: #666;
  line-height: 1.5;
  margin-bottom: 60rpx;
}

.empty-action {
  background-color: #007aff;
  color: #fff;
  border-radius: 10rpx;
  padding: 20rpx 40rpx;
  font-size: 28rpx;
  border: none;
}
</style>
