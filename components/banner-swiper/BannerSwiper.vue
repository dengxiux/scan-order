<template>
  <swiper
    class="banner-swiper"
    :indicator-dots="true"
    :autoplay="autoplay"
    :interval="interval"
    :circular="true"
    @change="onChange"
  >
    <swiper-item v-for="(banner, index) in banners" :key="banner.id">
      <view class="banner-item" @click="onBannerClick(banner)">
        <image :src="banner.image" class="banner-image" mode="aspectFill" />
        <view v-if="banner.title" class="banner-title">
          <text>{{ banner.title }}</text>
        </view>
      </view>
    </swiper-item>
  </swiper>
</template>

<script>
export default {
  name: "BannerSwiper",
  props: {
    banners: {
      type: Array,
      default: () => [],
    },
    autoplay: {
      type: Boolean,
      default: true,
    },
    interval: {
      type: Number,
      default: 3000,
    },
  },
  methods: {
    onChange(e) {
      this.$emit("change", e.detail.current);
    },
    onBannerClick(banner) {
      this.$emit("banner-click", banner);
    },
  },
};
</script>

<style scoped>
.banner-swiper {
  height: 400rpx;
}

.banner-item {
  position: relative;
  height: 100%;
}

.banner-image {
  width: 100%;
  height: 100%;
}

.banner-title {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
  padding: 40rpx 30rpx 20rpx;
  color: #fff;
  font-size: 28rpx;
}
</style>
