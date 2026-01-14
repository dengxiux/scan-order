<template>
  <view class="container">
    <view class="tab-bar">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-item"
        :class="{ active: currentTab === tab.key }"
        @click="switchTab(tab.key)"
      >
        {{ tab.name }}
      </view>
    </view>

    <view class="order-list">
      <view v-if="currentOrders.length > 0">
        <view
          v-for="order in currentOrders"
          :key="order.id"
          class="order-item"
          @click="viewOrderDetail(order.id)"
        >
          <view class="order-header">
            <text class="order-number">订单号：{{ order.id }}</text>
            <!-- :class="getStatusClass(order.status)" -->
            <text class="order-status">
              {{ getStatusText(order.status) }}
            </text>
          </view>

          <view class="order-products">
            <view
              v-for="item in order.items.slice(0, 3)"
              :key="item.productId"
              class="product-item"
            >
              <image :src="item.image" class="product-image" />
              <view class="product-info">
                <text class="product-name">{{ item.name }}</text>
                <text class="product-spec" v-if="item.spec">{{
                  formatSpec(item.spec)
                }}</text>
                <text class="product-price"
                  >¥{{ (item.price / 100).toFixed(2) }} x{{
                    item.quantity
                  }}</text
                >
              </view>
            </view>
            <text v-if="order.items.length > 3" class="more-products">
              等{{ order.items.length }}件商品
            </text>
          </view>

          <view class="order-footer">
            <text class="order-time">{{ formatTime(order.createTime) }}</text>
            <text class="order-total"
              >合计：¥{{ (order.totalAmount / 100).toFixed(2) }}</text
            >
          </view>

          <view class="order-actions">
            <button
              v-if="order.status === 1"
              class="action-btn cancel-btn"
              @click.stop="cancelOrder(order.id)"
            >
              取消订单
            </button>
            <button
              v-if="order.status === 1"
              class="action-btn pay-btn"
              @click.stop="payOrder(order.id)"
            >
              立即支付
            </button>
            <button
              v-if="order.status === 3"
              class="action-btn reorder-btn"
              @click.stop="reorder(order)"
            >
              再次购买
            </button>
          </view>
        </view>
      </view>

      <empty-state
        v-else
        type="order"
        title="暂无订单"
        description="您还没有相关订单"
        action-text="去购物"
        @action-click="goShopping"
      />
    </view>
  </view>
</template>

<script>
import EmptyState from "@/components/empty-state/EmptyState.vue";
import { mapState } from "vuex";

export default {
  components: {
    EmptyState,
  },
  data() {
    return {
      currentTab: "all",
      tabs: [
        { key: "all", name: "全部" },
        { key: "pending", name: "待支付" },
        { key: "paid", name: "已支付" },
        { key: "completed", name: "已完成" },
        { key: "cancelled", name: "已取消" },
      ],
      orders: [],
    };
  },
  computed: {
    ...mapState("user", ["isLoggedIn"]),
    currentOrders() {
      if (this.currentTab === "all") {
        return this.orders;
      }

      const statusMap = {
        pending: 1,
        paid: 2,
        completed: 3,
        cancelled: 4,
      };

      return this.orders.filter(
        (order) => order.status === statusMap[this.currentTab]
      );
    },
  },
  onLoad() {
    this.loadOrders();
  },
  methods: {
    async loadOrders() {
      if (!this.isLoggedIn) {
        uni.showToast({
          title: "请先登录",
          icon: "none",
        });
        return;
      }

      try {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1000));

        this.orders = [
          {
            id: "ORD202401001",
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
            ],
            totalAmount: 2800,
            createTime: new Date("2024-01-15 12:30:00"),
          },
          {
            id: "ORD202401002",
            status: 3,
            items: [
              {
                productId: "p002",
                name: "麻婆豆腐",
                price: 2200,
                quantity: 2,
                image: "/static/product2.jpg",
              },
            ],
            totalAmount: 4400,
            createTime: new Date("2024-01-14 18:45:00"),
          },
        ];
      } catch (error) {
        uni.showToast({
          title: "加载失败",
          icon: "none",
        });
      }
    },
    switchTab(tabKey) {
      this.currentTab = tabKey;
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
    getStatusClass(status) {
      const classMap = {
        1: "pending",
        2: "paid",
        3: "completed",
        4: "cancelled",
      };
      return classMap[status] || "";
    },
    formatSpec(spec) {
      if (!spec) return "";
      return Object.values(spec).join("，");
    },
    formatTime(time) {
      const date = new Date(time);
      return `${date.getMonth() + 1}-${date.getDate()} ${date.getHours()}:${date
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;
    },
    viewOrderDetail(orderId) {
      uni.navigateTo({
        url: `/packageUser/pages/order-detail/order-detail?id=${orderId}`,
      });
    },
    cancelOrder(orderId) {
      uni.showModal({
        title: "确认取消",
        content: "确定要取消这个订单吗？",
        success: (res) => {
          if (res.confirm) {
            // 取消订单逻辑
            console.log("取消订单:", orderId);
            uni.showToast({
              title: "订单已取消",
              icon: "success",
            });
            this.loadOrders();
          }
        },
      });
    },
    payOrder(orderId) {
      console.log("支付订单:", orderId);
      uni.showToast({
        title: "支付功能开发中",
        icon: "none",
      });
    },
    reorder(order) {
      // 重新购买逻辑
      order.items.forEach((item) => {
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
    goShopping() {
      uni.switchTab({
        url: "/pages/category/category",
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

.tab-bar {
  background-color: #fff;
  display: flex;
  border-bottom: 1rpx solid #e5e5e5;
}

.tab-item {
  flex: 1;
  padding: 30rpx 0;
  text-align: center;
  font-size: 28rpx;
  color: #666;
}

.tab-item.active {
  color: #007aff;
  font-weight: bold;
  border-bottom: 4rpx solid #007aff;
}

.order-list {
  padding: 20rpx;
}

.order-item {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.order-number {
  font-size: 26rpx;
  color: #666;
}

.order-status {
  font-size: 26rpx;
  font-weight: bold;
}

.order-status.pending {
  color: #ff9500;
}

.order-status.paid {
  color: #007aff;
}

.order-status.completed {
  color: #34c759;
}

.order-status.cancelled {
  color: #999;
}

.order-products {
  margin-bottom: 20rpx;
}

.product-item {
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
}

.product-image {
  width: 80rpx;
  height: 80rpx;
  border-radius: 10rpx;
  margin-right: 20rpx;
}

.product-info {
  flex: 1;
}

.product-name {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 5rpx;
  display: block;
}

.product-spec {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 5rpx;
  display: block;
}

.product-price {
  font-size: 26rpx;
  color: #ff4757;
}

.more-products {
  font-size: 24rpx;
  color: #999;
  text-align: center;
  display: block;
  margin-top: 10rpx;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f5f5f5;
}

.order-time {
  font-size: 24rpx;
  color: #999;
}

.order-total {
  font-size: 28rpx;
  font-weight: bold;
  color: #ff4757;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 20rpx;
}

.action-btn {
  padding: 15rpx 30rpx;
  border-radius: 10rpx;
  font-size: 26rpx;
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
