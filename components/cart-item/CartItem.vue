<template>
  <view class="cart-item">
    <image :src="item.image" class="item-image" mode="aspectFill" />
    <view class="item-info">
      <text class="item-name">{{ item.name }}</text>
      <text v-if="item.spec" class="item-spec">{{
        formatSpec(item.spec)
      }}</text>
      <view class="item-footer">
        <text class="item-price">¥{{ (item.price / 100).toFixed(2) }}</text>
        <view v-if="editable" class="quantity-control">
          <button class="quantity-btn" @click="decreaseQuantity">-</button>
          <text class="quantity-text">{{ item.quantity }}</text>
          <button class="quantity-btn" @click="increaseQuantity">+</button>
        </view>
        <text v-else class="quantity-display">x{{ item.quantity }}</text>
      </view>
    </view>
    <view v-if="editable" class="item-actions">
      <button class="remove-btn" @click="onRemove">删除</button>
    </view>
  </view>
</template>

<script>
export default {
  name: "CartItem",
  props: {
    item: {
      type: Object,
      required: true,
    },
    editable: {
      type: Boolean,
      default: true,
    },
  },
  methods: {
    formatSpec(spec) {
      if (!spec) return "";
      return Object.values(spec).join("，");
    },
    increaseQuantity() {
      this.$emit("quantity-change", {
        productId: this.item.productId,
        quantity: this.item.quantity + 1,
      });
    },
    decreaseQuantity() {
      if (this.item.quantity > 1) {
        this.$emit("quantity-change", {
          productId: this.item.productId,
          quantity: this.item.quantity - 1,
        });
      }
    },
    onRemove() {
      console.log(
        this.item,
        "cart-item---onRemove---",
        this.item.productId,
        this.item.specKey
      );

      this.$emit("remove-item", this.item.productId, this.item.specKey);
    },
  },
};
</script>

<style scoped>
.cart-item {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
}

.item-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 10rpx;
  margin-right: 20rpx;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  display: block;
}

.item-spec {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 20rpx;
  display: block;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-price {
  font-size: 28rpx;
  color: #ff4757;
  font-weight: bold;
}

.quantity-control {
  display: flex;
  align-items: center;
}

.quantity-btn {
  width: 60rpx;
  height: 60rpx;
  border-radius: 30rpx;
  background-color: #f5f5f5;
  color: #333;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin: 0;
  border: none;
}

.quantity-text {
  margin: 0 20rpx;
  font-size: 28rpx;
  min-width: 60rpx;
  text-align: center;
}

.quantity-display {
  font-size: 24rpx;
  color: #666;
}

.item-actions {
  margin-left: 20rpx;
}

.remove-btn {
  background-color: #ff4757;
  color: #fff;
  border-radius: 10rpx;
  padding: 10rpx 20rpx;
  font-size: 24rpx;
  border: none;
}
</style>
