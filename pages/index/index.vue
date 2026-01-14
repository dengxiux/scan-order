<template>
  <view class="container">
    <banner-swiper
      :banners="banners"
      :autoplay="true"
      :interval="3000"
      @banner-click="onBannerClick"
    />
    <view class="content">
      <text class="title">欢迎使用扫码点餐</text>
      <view class="product-list">
        <product-card
          v-for="product in currentProducts"
          :key="product.id"
          :product="product"
          :show-add-button="true"
          @add-to-cart="addToCart"
          @product-click="viewProduct"
        />
      </view>
    </view>
  </view>
</template>

<script>
import BannerSwiper from "@/components/banner-swiper/BannerSwiper.vue";
import ProductCard from "@/components/product-card/ProductCard.vue";
import { mapState, mapActions } from "vuex";
export default {
  components: {
    BannerSwiper,
    ProductCard,
  },
  data() {
    return {
      banners: [],
    };
  },
  computed: {
    ...mapState("product", ["categories", "products", "currentCategory"]),
    currentProducts() {
      return this.products;
    },
  },
  onLoad() {
    this.loadBanners();
    this.loadProducts();
  },
  methods: {
    ...mapActions("product", ["loadCategories", "loadProducts"]),
    ...mapActions("cart", ["addProduct"]),
    addToCart(product) {
      this.addProduct(product);
      uni.showToast({
        title: "已添加到购物车",
        icon: "success",
      });
    },
    loadBanners() {
      // 模拟轮播图数据
      this.banners = [
        {
          id: "1",
          image: "/static/banner1.jpeg",
          title: "特色菜品",
          link: "/pages/product-detail/product-detail?id=1",
        },
        {
          id: "2",
          image: "/static/banner2.jpeg",
          title: "今日推荐",
          link: "/pages/category/category?categoryId=hot",
        },
      ];
    },
    onBannerClick(banner) {
      if (banner.link) {
        uni.navigateTo({
          url: banner.link,
        });
      }
    },
    viewProduct(product) {
      uni.navigateTo({
        url: `/pages/product-detail/product-detail?id=${product.id}`,
      });
    },
  },
};
</script>

<style scoped>
.container {
  background-color: #f8f8f8;
  min-height: 100vh;
}

.content {
  padding: 20rpx;
}

.title {
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
  margin-top: 40rpx;
}
</style>
