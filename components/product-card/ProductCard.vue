<template>
  <view class="product-card" @click="onProductClick">
    <image :src="product.image" class="product-image" mode="aspectFill" />
    <view class="product-info">
      <text class="product-name">{{ product.name }}</text>
      <text class="product-description">{{ product.description }}</text>
      <view class="product-footer">
        <view class="price-info">
          <text class="current-price"
            >¥{{ (product.price / 100).toFixed(2) }}</text
          >
          <text v-if="product.originalPrice" class="original-price">
            ¥{{ (product.originalPrice / 100).toFixed(2) }}
          </text>
        </view>
        <button
          v-if="showAddButton"
          class="add-btn"
          @click.stop="showSpecModal"
        >
          +
        </button>
      </view>
    </view>
    <product-spec
      :visible="specModalVisible"
      :product="product"
      :specs="specs"
      @spec-selected="onSpecSelected"
      @add-to-cart="onAddToCart"
      @close="closeSpecModal"
    />
  </view>
</template>

<script>
import ProductSpec from "@/components/product-spec/ProductSpec.vue";
export default {
  name: "ProductCard",
  components: {
    ProductSpec,
  },
  props: {
    product: {
      type: Object,
      required: true,
    },
    showAddButton: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      specs: [
        {
          name: "辣度",
          options: ["不辣", "微辣", "中辣", "特辣"],
        },
        {
          name: "份量",
          options: ["小份", "中份", "大份"],
        },
      ],
      specModalVisible: false,
    };
  },
  methods: {
    showSpecModal() {
      this.specModalVisible = true;
    },
    closeSpecModal() {
      this.specModalVisible = false;
    },
    onSpecSelected(spec) {
      this.selectedSpec = spec;
    },
    onProductClick() {
      this.$emit("product-click", this.product);
    },
    onAddToCart() {
      this.$emit("add-to-cart", this.product);
    },
  },
};
</script>

<style scoped>
.product-card {
  width: calc(100% - 10rpx);
  background-color: #fff;
  border-radius: 20rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.product-image {
  width: 100%;
  height: 300rpx;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-description {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 20rpx;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-info {
  display: flex;
  align-items: center;
}

.current-price {
  font-size: 28rpx;
  color: #ff4757;
  font-weight: bold;
  margin-right: 10rpx;
}

.original-price {
  font-size: 20rpx;
  color: #999;
  text-decoration: line-through;
}

.add-btn {
  width: 60rpx;
  height: 60rpx;
  border-radius: 30rpx;
  background-color: #007aff;
  color: #fff;
  font-size: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin: 0;
  border: none;
}
</style>
