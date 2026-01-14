<template>
  <view class="container">
    <view class="category-list">
      <view
        v-for="category in categories"
        :key="category.id"
        class="category-item"
        :class="{ active: currentCategory === category.id }"
        @click="selectCategory(category.id)"
      >
        {{ category.name }}
      </view>
    </view>

    <view class="product-list">
      <product-card
        v-for="product in currentProducts"
        :key="product.id"
        :product="product"
        :show-add-button="true"
        @add-to-cart="addToCart"
        @product-click="viewProduct"
      />
      <empty-state
        v-if="currentProducts.length === 0"
        type="category"
        title="暂无商品"
        description="该分类下暂时没有商品"
      />
    </view>
  </view>
</template>

<script>
import ProductCard from "@/components/product-card/ProductCard.vue";
import EmptyState from "@/components/empty-state/EmptyState.vue";
import { mapState, mapActions } from "vuex";

export default {
  components: {
    ProductCard,
    EmptyState,
  },

  computed: {
    ...mapState("product", ["categories", "products", "currentCategory"]),
    currentProducts() {
      return this.products.filter(
        (product) => product.categoryId === this.currentCategory
      );
    },
  },
  onLoad() {
    this.loadCategories();
    this.loadProducts();
  },
  methods: {
    ...mapActions("product", ["loadCategories", "loadProducts"]),
    ...mapActions("cart", ["addProduct"]),
    selectCategory(categoryId) {
      this.$store.commit("product/SET_CURRENT_CATEGORY", categoryId);
    },

    addToCart(product) {
      this.addProduct(product);
      uni.showToast({
        title: "已添加到购物车",
        icon: "success",
      });
    },
    viewProduct(product) {
      uni.navigateTo({
        url: `/packageProduct/pages/product-detail/product-detail?id=${product.id}`,
      });
    },
  },
};
</script>

<style scoped>
.container {
  display: flex;
  height: 100vh;
}

.category-list {
  width: 200rpx;
  background-color: #f5f5f5;
  border-right: 1rpx solid #e5e5e5;
}

.category-item {
  padding: 30rpx 20rpx;
  text-align: center;
  font-size: 28rpx;
  border-bottom: 1rpx solid #e5e5e5;
}

.category-item.active {
  background-color: #fff;
  color: #007aff;
  font-weight: bold;
}

.product-list {
  flex: 1;
  padding: 20rpx;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
</style>
