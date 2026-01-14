<template>
  <view class="container">
    <view v-if="order" class="order-detail">
      <view class="status-card">
        <view class="status-icon">
          <text class="status-emoji">{{ getStatusEmoji(order.status) }}</text>
        </view>
        <view class="status-info">
          <text class="status-text">{{ getStatusText(order.status) }}</text>
          <text class="status-desc">{{ getStatusDesc(order.status) }}</text>
        </view>
      </view>

      <view class="order-info-card">
        <view class="card-title">订单信息</view>
        <view class="info-row">
          <text class="info-label">订单号</text>
          <text class="info-value">{{ order.id }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">下单时间</text>
          <text class="info-value">{{ formatDateTime(order.createTime) }}</text>
        </view>
        <view class="info-row" v-if="order.payTime">
          <text class="info-label">支付时间</text>
          <text class="info-value">{{ formatDateTime(order.payTime) }}</text>
        </view>
      </view>

      <view class="products-card">
        <view class="card-title">商品信息</view>
        <view
          v-for="item in order.items"
          :key="item.productId"
          class="product-item"
        >
          <image :src="item.image" class="product-image" />
          <view class="product-info">
            <text class="product-name">{{ item.name }}</text>
            <text class="product-spec" v-if="item.spec">{{
              formatSpec(item.spec)
            }}</text>
            <view class="product-price-info">
              <text class="product-price"
                >¥{{ (item.price / 100).toFixed(2) }}</text
              >
              <text class="product-quantity">x{{ item.quantity }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="amount-card">
        <view class="card-title">费用明细</view>
        <view class="amount-row">
          <text class="amount-label">商品总价</text>
          <text class="amount-value"
            >¥{{ (order.totalAmount / 100).toFixed(2) }}</text
          >
        </view>
        <view class="amount-row">
          <text class="amount-label">配送费</text>
          <text class="amount-value">¥0.00</text>
        </view>
        <view class="amount-row total">
          <text class="amount-label">实付金额</text>
          <text class="amount-value"
            >¥{{ (order.totalAmount / 100).toFixed(2) }}</text
          >
        </view>
      </view>

      <view class="remark-card" v-if="order.remark">
        <view class="card-title">备注信息</view>
        <text class="remark-text">{{ order.remark }}</text>
      </view>
    </view>

    <loading-state v-else type="skeleton" :visible="true" />

    <view class="action-bar" v-if="order">
      <button
        v-if="order.status === 1"
        class="action-btn cancel-btn"
        @click="cancelOrder"
      >
        取消订单
      </button>
      <button
        v-if="order.status === 1"
        class="action-btn pay-btn"
        @click="payOrder"
      >
        立即支付
      </button>
      <button
        v-if="order.status === 3"
        class="action-btn reorder-btn"
        @click="reorder"
      >
        再次购买
      </button>
    </view>
  </view>
</template>

<script>
import LoadingState from "@/components/loading-state/LoadingState.vue";

export default {
  components: {
    LoadingState,
  },
  data() {
    return {
      orderId: "",
      order: null,
    };
  },
  onLoad(options) {
    if (options.id) {
      this.orderId = options.id;
      this.loadOrderDetail();
    }
  },
  methods: {
    async loadOrderDetail() {
      try {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1000));

        this.order = {
          id: this.orderId,
          status: 1,
          items: [
            {
              productId: "p001",
              name: "宫保鸡丁",
              price: 2800,
              quantity: 1,
              image: "/static/product1.jpg",
              spec: { 辣度: "中辣", 份量: "中份" },
            },
            {
              productId: "p002",
              name: "麻婆豆腐",
              price: 2200,
              quantity: 1,
              image: "/static/product2.jpg",
            },
          ],
          totalAmount: 5000,
          createTime: new Date("2024-01-15 12:30:00"),
          payTime: null,
          remark: "少放辣椒，谢谢",
        };
      } catch (error) {
        uni.showToast({
          title: "加载失败",
          icon: "none",
        });
      }
    },
    getStatusEmoji(status) {
      const emojiMap = {
        1: "⏰",
        2: "✅",
        3: "🎉",
        4: "❌",
      };
      return emojiMap[status] || "❓";
    },
    getStatusText(status) {
      const statusMap = {
        1: "待支付",
        2: "已支付",
        3: "已完成",
        4: "已取消",
      };
      return statusMap[status] || "未知状态";
    },
    getStatusDesc(status) {
      const descMap = {
        1: "请在30分钟内完成支付",
        2: "商家正在准备您的订单",
        3: "感谢您的光临，欢迎再次购买",
        4: "订单已取消",
      };
      return descMap[status] || "";
    },
    formatSpec(spec) {
      if (!spec) return "";
      return Object.values(spec).join("，");
    },
    formatDateTime(time) {
      const date = new Date(time);
      return `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ${date
        .getHours()
        .toString()
        .padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
    },
    cancelOrder() {
      uni.showModal({
        title: "确认取消",
        content: "确定要取消这个订单吗？",
        success: (res) => {
          if (res.confirm) {
            // 取消订单逻辑
            this.order.status = 4;
            uni.showToast({
              title: "订单已取消",
              icon: "success",
            });
          }
        },
      });
    },
    payOrder() {
      uni.showToast({
        title: "支付功能开发中",
        icon: "none",
      });
    },
    reorder() {
      // 重新购买逻辑
      this.order.items.forEach((item) => {
        this.$store.dispatch("cart/addProduct", item);
      });

      uni.showToast({
        title: "已添加到购物车",
        icon: "success",
      });

      uni.switchTab({
        url: "/pages/cart/cart",
      });
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding-bottom: 120rpx;
}

.status-card {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 40rpx;
  display: flex;
  align-items: center;
}

.status-icon {
  margin-right: 30rpx;
}

.status-emoji {
  font-size: 60rpx;
}

.status-info {
  flex: 1;
}

.status-text {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  display: block;
}

.status-desc {
  font-size: 26rpx;
  color: #666;
}

.order-info-card,
.products-card,
.amount-card,
.remark-card {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.card-title {
  font-size: 30rpx;
  font-weight: bold;
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.info-label {
  font-size: 28rpx;
  color: #666;
}

.info-value {
  font-size: 28rpx;
  color: #333;
}

.product-item {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.product-item:last-child {
  margin-bottom: 0;
}

.product-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 10rpx;
  margin-right: 20rpx;
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  display: block;
}

.product-spec {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 15rpx;
  display: block;
}

.product-price-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 28rpx;
  color: #ff4757;
  font-weight: bold;
}

.product-quantity {
  font-size: 26rpx;
  color: #666;
}

.amount-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.amount-row:last-child {
  margin-bottom: 0;
}

.amount-row.total {
  padding-top: 20rpx;
  border-top: 1rpx solid #f5f5f5;
  font-weight: bold;
}

.amount-label {
  font-size: 28rpx;
  color: #666;
}

.amount-value {
  font-size: 28rpx;
  color: #333;
}

.amount-row.total .amount-value {
  color: #ff4757;
  font-size: 32rpx;
}

.remark-text {
  font-size: 28rpx;
  color: #666;
  line-height: 1.6;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  padding: 20rpx;
  border-top: 1rpx solid #e5e5e5;
  display: flex;
  justify-content: flex-end;
  gap: 20rpx;
}

.action-btn {
  padding: 20rpx 40rpx;
  border-radius: 10rpx;
  font-size: 28rpx;
  border: 1rpx solid #e5e5e5;
}

.cancel-btn {
  background-color: #fff;
  color: #666;
}

.pay-btn {
  background-color: #ff4757;
  color: #fff;
  border-color: #ff4757;
}

.reorder-btn {
  background-color: #007aff;
  color: #fff;
  border-color: #007aff;
}
</style>
