<template>
  <view class="container">
    <view v-if="product" class="product-detail">
      <swiper class="product-images" :indicator-dots="true">
        <swiper-item v-for="(image, index) in product.images" :key="index">
          <image :src="image" class="product-image" mode="aspectFill" />
        </swiper-item>
      </swiper>

      <view class="product-info">
        <view class="product-header">
          <text class="product-name">{{ product.name }}</text>
          <view class="product-price">
            <text class="current-price"
              >¥{{ (product.price / 100).toFixed(2) }}</text
            >
            <text v-if="product.originalPrice" class="original-price">
              ¥{{ (product.originalPrice / 100).toFixed(2) }}
            </text>
          </view>
        </view>

        <view class="product-description">
          <text class="description-text">{{ product.description }}</text>
        </view>
      </view>

      <view class="action-bar">
        <button class="add-cart-btn" @click="showSpecModal">加入购物车</button>
        <button class="buy-now-btn" @click="buyNow">立即购买</button>
      </view>
    </view>

    <loading-state v-else type="skeleton" :visible="true" />

    <product-spec
      :visible="specModalVisible"
      :product="product"
      :specs="specs"
      @spec-selected="onSpecSelected"
      :price-variations="priceVariations"
      @add-to-cart="addToCart"
      @close="closeSpecModal"
    />
  </view>
</template>

<script>
import LoadingState from "@/components/loading-state/LoadingState.vue";
import ProductSpec from "@/components/product-spec/ProductSpec.vue";
import { mapActions } from "vuex";

export default {
  components: {
    LoadingState,
    ProductSpec,
  },
  data() {
    return {
      product: null,
      specs: [],
      specModalVisible: false,
      selectedSpec: null,
      price: 2500,
      priceVariations: [
        {
          specs: [
            { name: "份量", value: "小份" },
            { name: "辣度", value: "微辣" },
          ],
          price: 2000,
        },
        {
          specs: [
            { name: "份量", value: "小份" },
            { name: "辣度", value: "中辣" },
          ],
          price: 2200,
        },
        {
          specs: [
            { name: "份量", value: "小份" },
            { name: "辣度", value: "特辣" },
          ],
          price: 2400,
        },
        {
          specs: [
            { name: "份量", value: "中份" },
            { name: "辣度", value: "微辣" },
          ],
          price: 2500,
        },
        {
          specs: [
            { name: "份量", value: "中份" },
            { name: "辣度", value: "中辣" },
          ],
          price: 2700,
        },
        {
          specs: [
            { name: "份量", value: "中份" },
            { name: "辣度", value: "特辣" },
          ],
          price: 2900,
        },
        {
          specs: [
            { name: "份量", value: "大份" },
            { name: "辣度", value: "微辣" },
          ],
          price: 3000,
        },
        {
          specs: [
            { name: "份量", value: "大份" },
            { name: "辣度", value: "中辣" },
          ],
          price: 3200,
        },
        {
          specs: [
            { name: "份量", value: "大份" },
            { name: "辣度", value: "特辣" },
          ],
          price: 3400,
        },
      ],
    };
  },
  onLoad(options) {
    if (options.id) {
      this.loadProduct(options.id);
    }
  },
  methods: {
    ...mapActions("cart", ["addProduct"]),
    async loadProduct(productId) {
      try {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1000));

        this.product = {
          id: productId,
          name: "宫保鸡丁",
          price: 2800,
          originalPrice: 3200,
          images: ["/static/product1.jpg", "/static/product2.jpeg"],
          description:
            "经典川菜，鸡肉嫩滑，花生香脆，口感丰富。选用优质鸡胸肉，配以花生米、干辣椒等精心烹制而成。",
          categoryId: "c001",
        };

        this.specs = [
          {
            name: "辣度",
            options: ["不辣", "微辣", "中辣", "特辣"],
          },
          {
            name: "份量",
            options: ["小份", "中份", "大份"],
          },
        ];
      } catch (error) {
        uni.showToast({
          title: "加载失败",
          icon: "none",
        });
      }
    },
    showSpecModal() {
      this.specModalVisible = true;
    },
    closeSpecModal() {
      this.specModalVisible = false;
    },
    onSpecSelected(spec) {
      this.selectedSpec = spec;
    },
    addToCart(data) {
      this.addProduct({
        ...this.product,
        quantity: data.quantity,
        spec: data.spec,
        specKey: data.specKey,
      });
      console.log("addToCart---data---", data, data.specKey);

      this.specModalVisible = false;
      uni.showToast({
        title: "已添加到购物车",
        icon: "success",
      });
    },
    buyNow() {
      uni.showToast({
        title: "功能开发中",
        icon: "none",
      });
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #fff;
}

.product-images {
  height: 600rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

.product-info {
  padding: 30rpx;
}

.product-header {
  margin-bottom: 30rpx;
}

.product-name {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.product-price {
  display: flex;
  align-items: center;
}

.current-price {
  font-size: 32rpx;
  color: #ff4757;
  font-weight: bold;
  margin-right: 20rpx;
}

.original-price {
  font-size: 24rpx;
  color: #999;
  text-decoration: line-through;
}

.product-description {
  padding: 30rpx 0;
  border-top: 1rpx solid #f5f5f5;
}

.description-text {
  font-size: 28rpx;
  line-height: 1.6;
  color: #666;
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
  gap: 20rpx;
}

.add-cart-btn {
  flex: 1;
  background-color: #ffa502;
  color: #fff;
  border-radius: 10rpx;
  font-size: 28rpx;
}

.buy-now-btn {
  flex: 1;
  background-color: #ff4757;
  color: #fff;
  border-radius: 10rpx;
  font-size: 28rpx;
}
</style>
