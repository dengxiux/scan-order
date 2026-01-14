<template>
  <view class="container">
    <view v-if="items.length > 0" class="cart-content">
      <view class="cart-list">
        <cart-item
          v-for="item in items"
          :key="item.productId"
          :item="item"
          :editable="true"
          @quantity-change="updateQuantity"
          @remove-item="removeItem"
        />
      </view>

      <view class="cart-footer">
        <view class="total-info">
          <text class="total-text"
            >总计: ¥{{ (totalPrice / 100).toFixed(2) }}</text
          >
          <text class="quantity-text">共{{ totalQuantity }}件商品</text>
        </view>
        <button class="checkout-btn" @click="checkout">去结算</button>
      </view>
    </view>

    <empty-state
      v-else
      type="cart"
      title="购物车是空的"
      description="快去选购您喜欢的商品吧"
      action-text="去选购"
      @action-click="goShopping"
    />
  </view>
</template>

<script>
import CartItem from "@/components/cart-item/CartItem.vue";
import EmptyState from "@/components/empty-state/EmptyState.vue";
import { mapState, mapActions } from "vuex";

export default {
  components: {
    CartItem,
    EmptyState,
  },
  computed: {
    ...mapState("cart", ["items", "totalPrice", "totalQuantity"]),
  },
  methods: {
    ...mapActions("cart", ["updateQuantity", "removeProduct"]),
    updateQuantity(data) {
      this.updateQuantity(data);
    },
    removeItem(productId, specKey) {
      console.log("cart---specKey---", specKey);

      uni.showModal({
        title: "确认删除",
        content: "确定要删除这个商品吗？",
        success: (res) => {
          if (res.confirm) {
            this.removeProduct(productId, specKey);
          }
        },
      });
    },
    checkout() {
      if (this.items.length === 0) {
        uni.showToast({
          title: "购物车为空",
          icon: "none",
        });
        return;
      }

      // 检查登录状态
      const isLoggedIn = this.$store.state.user.isLoggedIn;
      if (!isLoggedIn) {
        uni.showModal({
          title: "需要登录",
          content: "请先登录后再进行结算",
          success: (res) => {
            if (res.confirm) {
              uni.switchTab({
                url: "/pages/profile/profile",
              });
            }
          },
        });
        return;
      }

      uni.showToast({
        title: "功能开发中",
        icon: "none",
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

.cart-content {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.cart-list {
  flex: 1;
  padding: 20rpx;
}

.cart-footer {
  background-color: #fff;
  padding: 20rpx;
  border-top: 1rpx solid #e5e5e5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.total-info {
  display: flex;
  flex-direction: column;
}

.total-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #ff4757;
}

.quantity-text {
  font-size: 24rpx;
  color: #666;
  margin-top: 10rpx;
}

.checkout-btn {
  background-color: #007aff;
  color: #fff;
  border-radius: 10rpx;
  padding: 20rpx 40rpx;
  font-size: 28rpx;
}
</style>
