<template>
  <view class="container">
    <view class="search-header">
      <view class="search-box">
        <input
          class="search-input"
          placeholder="搜索商品"
          v-model="searchKeyword"
          @input="onSearchInput"
          @confirm="onSearch"
        />
        <button class="search-btn" @click="onSearch">搜索</button>
      </view>
    </view>

    <view class="search-content">
      <!-- 搜索历史 -->
      <view
        v-if="!searchKeyword && searchHistory.length > 0"
        class="search-history"
      >
        <view class="section-title">
          <text>搜索历史</text>
          <text class="clear-btn" @click="clearHistory">清空</text>
        </view>
        <view class="history-tags">
          <text
            v-for="(item, index) in searchHistory"
            :key="index"
            class="history-tag"
            @click="searchByHistory(item)"
          >
            {{ item }}
          </text>
        </view>
      </view>

      <!-- 热门搜索 -->
      <view v-if="!searchKeyword" class="hot-search">
        <view class="section-title">
          <text>热门搜索</text>
        </view>
        <view class="hot-tags">
          <text
            v-for="(item, index) in hotSearchList"
            :key="index"
            class="hot-tag"
            @click="searchByHot(item)"
          >
            {{ item }}
          </text>
        </view>
      </view>

      <!-- 搜索结果 -->
      <view v-if="searchKeyword" class="search-results">
        <view v-if="searchResults.length > 0" class="result-list">
          <product-card
            v-for="product in searchResults"
            :key="product.id"
            :product="product"
            :show-add-button="true"
            @add-to-cart="addToCart"
            @product-click="viewProduct"
          />
        </view>
        <empty-state
          v-else
          type="search"
          title="没有找到相关商品"
          description="换个关键词试试吧"
        />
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
      searchKeyword: "",
      searchResults: [],
      searchHistory: [],
      hotSearchList: ["宫保鸡丁", "麻婆豆腐", "红烧肉", "糖醋排骨", "鱼香肉丝"],
    };
  },
  computed: {
    ...mapState("product", ["products"]),
  },
  onLoad() {
    this.loadSearchHistory();
  },
  methods: {
    ...mapActions("cart", ["addProduct"]),
    onSearchInput() {
      // 实时搜索（防抖）
      clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => {
        if (this.searchKeyword.trim()) {
          this.performSearch();
        } else {
          this.searchResults = [];
        }
      }, 300);
    },
    onSearch() {
      if (this.searchKeyword.trim()) {
        this.performSearch();
        this.addToHistory(this.searchKeyword.trim());
      }
    },
    performSearch() {
      const keyword = this.searchKeyword.toLowerCase();
      this.searchResults = this.products.filter(
        (product) =>
          product.name.toLowerCase().includes(keyword) ||
          product.description.toLowerCase().includes(keyword)
      );
    },
    searchByHistory(keyword) {
      this.searchKeyword = keyword;
      this.performSearch();
    },
    searchByHot(keyword) {
      this.searchKeyword = keyword;
      this.performSearch();
      this.addToHistory(keyword);
    },
    addToHistory(keyword) {
      if (!this.searchHistory.includes(keyword)) {
        this.searchHistory.unshift(keyword);
        if (this.searchHistory.length > 10) {
          this.searchHistory.pop();
        }
        this.saveSearchHistory();
      }
    },
    loadSearchHistory() {
      try {
        const history = uni.getStorageSync("search_history");
        if (history) {
          this.searchHistory = history;
        }
      } catch (error) {
        console.error("加载搜索历史失败:", error);
      }
    },
    saveSearchHistory() {
      try {
        uni.setStorageSync("search_history", this.searchHistory);
      } catch (error) {
        console.error("保存搜索历史失败:", error);
      }
    },
    clearHistory() {
      uni.showModal({
        title: "确认清空",
        content: "确定要清空搜索历史吗？",
        success: (res) => {
          if (res.confirm) {
            this.searchHistory = [];
            this.saveSearchHistory();
          }
        },
      });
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

.search-header {
  background-color: #fff;
  padding: 20rpx;
  border-bottom: 1rpx solid #e5e5e5;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.search-input {
  flex: 1;
  height: 70rpx;
  padding: 0 20rpx;
  background-color: #f5f5f5;
  border-radius: 35rpx;
  font-size: 28rpx;
}

.search-btn {
  background-color: #007aff;
  color: #fff;
  border-radius: 10rpx;
  padding: 15rpx 30rpx;
  font-size: 28rpx;
}

.search-content {
  padding: 20rpx;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  font-size: 28rpx;
  font-weight: bold;
}

.clear-btn {
  color: #999;
  font-size: 24rpx;
  font-weight: normal;
}

.history-tags,
.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.history-tag,
.hot-tag {
  padding: 15rpx 25rpx;
  background-color: #f5f5f5;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #666;
}

.hot-tag {
  background-color: #e8f4ff;
  color: #007aff;
}

.result-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20rpx;
}
</style>
