<template>
  <view class="container">
    <view class="filter-bar">
      <view class="filter-item" @click="showSortModal">
        <text>{{ currentSort.name }}</text>
        <text class="arrow">▼</text>
      </view>
      <view class="filter-item" @click="showFilterModal">
        <text>筛选</text>
        <text class="arrow">▼</text>
      </view>
    </view>

    <view class="product-list">
      <product-card
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        :show-add-button="true"
        @add-to-cart="addToCart"
        @product-click="viewProduct"
      />
    </view>

    <empty-state
      v-if="filteredProducts.length === 0"
      type="category"
      title="暂无商品"
      description="该分类下暂时没有商品"
    />

    <!-- 排序弹窗 -->
    <view v-if="sortModalVisible" class="modal-overlay" @click="closeSortModal">
      <view class="sort-modal" @click.stop>
        <view class="modal-title">排序方式</view>
        <view
          v-for="sort in sortOptions"
          :key="sort.key"
          class="sort-option"
          :class="{ active: currentSort.key === sort.key }"
          @click="selectSort(sort)"
        >
          {{ sort.name }}
        </view>
      </view>
    </view>

    <!-- 筛选弹窗 -->
    <view
      v-if="filterModalVisible"
      class="modal-overlay"
      @click="closeFilterModal"
    >
      <view class="filter-modal" @click.stop>
        <view class="modal-title">价格筛选</view>
        <view class="price-filters">
          <view
            v-for="filter in priceFilters"
            :key="filter.key"
            class="price-option"
            :class="{ active: currentPriceFilter === filter.key }"
            @click="selectPriceFilter(filter.key)"
          >
            {{ filter.name }}
          </view>
        </view>
        <view class="filter-actions">
          <button class="reset-btn" @click="resetFilter">重置</button>
          <button class="confirm-btn" @click="confirmFilter">确定</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import ProductCard from "@/components/product-card/ProductCard.vue";
import EmptyState from "@/components/empty-state/EmptyState.vue";
import { mapActions, mapState } from "vuex";

export default {
  components: {
    ProductCard,
    EmptyState,
  },
  data() {
    return {
      categoryId: "",
      sortModalVisible: false,
      filterModalVisible: false,
      currentSort: { key: "default", name: "默认排序" },
      currentPriceFilter: "all",
      sortOptions: [
        { key: "default", name: "默认排序" },
        { key: "price_asc", name: "价格从低到高" },
        { key: "price_desc", name: "价格从高到低" },
        { key: "sales", name: "销量优先" },
      ],
      priceFilters: [
        { key: "all", name: "全部价格" },
        { key: "0-20", name: "20元以下" },
        { key: "20-50", name: "20-50元" },
        { key: "50-100", name: "50-100元" },
        { key: "100+", name: "100元以上" },
      ],
    };
  },
  computed: {
    ...mapState("product", ["products"]),
    categoryProducts() {
      if (!this.categoryId) return this.products;
      return this.products.filter(
        (product) => product.categoryId === this.categoryId
      );
    },
    filteredProducts() {
      let products = [...this.categoryProducts];

      // 价格筛选
      if (this.currentPriceFilter !== "all") {
        products = this.filterByPrice(products);
      }

      // 排序
      products = this.sortProducts(products);

      return products;
    },
  },
  onLoad(options) {
    if (options.categoryId) {
      this.categoryId = options.categoryId;
    }
    this.loadProducts();
  },
  methods: {
    ...mapActions("product", ["loadProducts"]),
    ...mapActions("cart", ["addProduct"]),
    filterByPrice(products) {
      const filter = this.currentPriceFilter;
      return products.filter((product) => {
        const price = product.price / 100;
        switch (filter) {
          case "0-20":
            return price < 20;
          case "20-50":
            return price >= 20 && price < 50;
          case "50-100":
            return price >= 50 && price < 100;
          case "100+":
            return price >= 100;
          default:
            return true;
        }
      });
    },
    sortProducts(products) {
      const sortKey = this.currentSort.key;
      switch (sortKey) {
        case "price_asc":
          return products.sort((a, b) => a.price - b.price);
        case "price_desc":
          return products.sort((a, b) => b.price - a.price);
        case "sales":
          return products.sort((a, b) => (b.sales || 0) - (a.sales || 0));
        default:
          return products;
      }
    },
    showSortModal() {
      this.sortModalVisible = true;
    },
    closeSortModal() {
      this.sortModalVisible = false;
    },
    selectSort(sort) {
      this.currentSort = sort;
      this.closeSortModal();
    },
    showFilterModal() {
      this.filterModalVisible = true;
    },
    closeFilterModal() {
      this.filterModalVisible = false;
    },
    selectPriceFilter(key) {
      this.currentPriceFilter = key;
    },
    resetFilter() {
      this.currentPriceFilter = "all";
    },
    confirmFilter() {
      this.closeFilterModal();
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
  min-height: 100vh;
  background-color: #f8f8f8;
}

.filter-bar {
  background-color: #fff;
  display: flex;
  border-bottom: 1rpx solid #e5e5e5;
}

.filter-item {
  flex: 1;
  padding: 30rpx;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  font-size: 28rpx;
}

.arrow {
  font-size: 20rpx;
  color: #999;
}

.product-list {
  padding: 20rpx;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20rpx;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.sort-modal,
.filter-modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  min-width: 500rpx;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40rpx;
}

.sort-option,
.price-option {
  padding: 25rpx 0;
  text-align: center;
  font-size: 28rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.sort-option:last-child,
.price-option:last-child {
  border-bottom: none;
}

.sort-option.active,
.price-option.active {
  color: #007aff;
  font-weight: bold;
}

.price-filters {
  margin-bottom: 40rpx;
}

.filter-actions {
  display: flex;
  gap: 20rpx;
}

.reset-btn,
.confirm-btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 10rpx;
  font-size: 28rpx;
}

.reset-btn {
  background-color: #f5f5f5;
  color: #333;
}

.confirm-btn {
  background-color: #007aff;
  color: #fff;
}
</style>
