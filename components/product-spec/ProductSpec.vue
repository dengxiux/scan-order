<template>
  <view v-if="visible" class="modal-overlay" @click="onClose">
    <view class="modal-content" @click.stop>
      <view class="modal-header">
        <text class="modal-title">选择规格</text>
        <text class="close-btn" @click="onClose">×</text>
      </view>

      <view class="modal-body">
        <view v-if="product" class="product-preview">
          <image
            :src="product.image || product.images[0]"
            class="product-image"
          />
          <view class="product-info">
            <text class="product-name">{{ product.name }}</text>
            <text class="product-price"
              >¥{{ (currentPrice / 100).toFixed(2) }}</text
            >
          </view>
        </view>

        <view class="spec-section" v-for="spec in specs" :key="spec.name">
          <text class="spec-title">{{ spec.name }}</text>
          <view class="spec-options">
            <view
              v-for="option in spec.options"
              :key="option"
              class="spec-option"
              :class="{ active: selectedSpecs[spec.name] === option }"
              @click="selectSpec(spec.name, option)"
            >
              {{ option }}
            </view>
          </view>
        </view>

        <view class="quantity-section">
          <text class="quantity-title">数量</text>
          <view class="quantity-control">
            <button class="quantity-btn" @click="decreaseQuantity">-</button>
            <text class="quantity-text">{{ quantity }}</text>
            <button class="quantity-btn" @click="increaseQuantity">+</button>
          </view>
        </view>

        <button class="confirm-btn" @click="confirmAddToCart">
          加入购物车
        </button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "ProductSpec",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    product: {
      type: Object,
      default: null,
    },
    specs: {
      type: Array,
      default: () => [],
    },
    priceVariations: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      selectedSpecs: {},
      quantity: 1,
    };
  },
  watch: {
    visible(newVal) {
      if (newVal) {
        this.resetData();
      }
    },
  },
  computed: {
    currentPrice() {
      if (!this.product) {
        return 0;
      }

      // 优先使用传入的 priceVariations，如果没有则使用 product.priceVariations
      const priceVariations =
        this.priceVariations.length > 0
          ? this.priceVariations
          : this.product?.priceVariations || [];

      // 只关注"份量"相关的规格
      const portionSpec = Object.entries(this.selectedSpecs).find(
        ([specName]) => specName.includes("份量") || specName.includes("size")
      );

      if (!portionSpec || priceVariations.length === 0) {
        return this.product.price || 0;
      }

      // 查找匹配的价格变体 - 只匹配份量规格
      const matchedVariant = priceVariations.find((variant) => {
        return variant.specs.some(
          (spec) =>
            spec.value === portionSpec[1] &&
            (spec.name.includes("份量") || spec.name.includes("size"))
        );
      });

      return matchedVariant ? matchedVariant.price : this.product.price;
    },
  },
  methods: {
    resetData() {
      this.selectedSpecs = {};
      this.quantity = 1;
    },
    selectSpec(specName, option) {
      this.selectedSpecs = {
        ...this.selectedSpecs,
        [specName]: option,
      };
      this.$emit("spec-selected", this.selectedSpecs);
    },
    increaseQuantity() {
      this.quantity++;
    },
    decreaseQuantity() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    },
    confirmAddToCart() {
      // 检查是否所有规格都已选择
      const requiredSpecs = this.specs.length;
      const selectedSpecs = Object.keys(this.selectedSpecs).length;

      if (requiredSpecs > 0 && selectedSpecs < requiredSpecs) {
        uni.showToast({
          title: "请选择完整规格",
          icon: "none",
        });
        return;
      }
      // 生成规格的唯一标识
      const specKey = this.generateSpecKey(this.selectedSpecs);
      this.$emit("add-to-cart", {
        quantity: this.quantity,
        spec: this.selectedSpecs,
        specKey: specKey,
      });
    },
    // 生成规格的唯一标识
    generateSpecKey(specs) {
      // 根据产品id和规格生成唯一标识
      const productId = this.product?.id || "";
      const sortedSpecs = Object.keys(specs)
        .sort()
        .map((key) => `${key}:${specs[key]}`)
        .join("|");

      return `${productId}|${sortedSpecs}`;
    },
    onClose() {
      this.$emit("close");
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
  align-items: flex-end;
  z-index: 1000;
}

.modal-content {
  background-color: #fff;
  border-radius: 40rpx 40rpx 0 0;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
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
  padding: 30rpx;
}

.product-preview {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;
  padding-bottom: 30rpx;
  border-bottom: 1rpx solid #f5f5f5;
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

.product-price {
  font-size: 32rpx;
  color: #ff4757;
  font-weight: bold;
}

.spec-section {
  margin-bottom: 40rpx;
}

.spec-title {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.spec-options {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.spec-option {
  padding: 15rpx 30rpx;
  border: 2rpx solid #e5e5e5;
  border-radius: 10rpx;
  font-size: 26rpx;
  background-color: #fff;
}

.spec-option.active {
  border-color: #007aff;
  background-color: #007aff;
  color: #fff;
}

.quantity-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 60rpx;
}

.quantity-title {
  font-size: 28rpx;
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
  margin: 0 30rpx;
  font-size: 28rpx;
  min-width: 60rpx;
  text-align: center;
}

.confirm-btn {
  width: 100%;
  background-color: #007aff;
  color: #fff;
  border-radius: 10rpx;
  padding: 25rpx;
  font-size: 28rpx;
  border: none;
}
</style>
