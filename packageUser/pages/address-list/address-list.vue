<template>
  <view class="container">
    <view class="address-list">
      <view v-if="addresses.length > 0">
        <view
          v-for="address in addresses"
          :key="address.id"
          class="address-item"
          @click="selectAddress(address)"
        >
          <view class="address-info">
            <view class="address-header">
              <text class="contact-name">{{ address.name }}</text>
              <text class="contact-phone">{{ address.phone }}</text>
              <text v-if="address.isDefault" class="default-tag">默认</text>
            </view>
            <text class="address-detail">{{ getFullAddress(address) }}</text>
          </view>

          <view class="address-actions">
            <button
              class="action-btn edit-btn"
              @click.stop="editAddress(address)"
            >
              编辑
            </button>
            <button
              class="action-btn delete-btn"
              @click.stop="deleteAddress(address.id)"
            >
              删除
            </button>
          </view>
        </view>
      </view>

      <empty-state
        v-else
        type="address"
        title="暂无收货地址"
        description="添加收货地址，享受便捷配送服务"
        action-text="添加地址"
        @action-click="addAddress"
      />
    </view>

    <view class="add-button">
      <button class="add-address-btn" @click="addAddress">
        + 新增收货地址
      </button>
    </view>
  </view>
</template>

<script>
import EmptyState from "@/components/empty-state/EmptyState.vue";

export default {
  components: {
    EmptyState,
  },
  data() {
    return {
      addresses: [],
      selectMode: false, // 是否为选择地址模式
    };
  },
  onLoad(options) {
    if (options.select === "true") {
      this.selectMode = true;
      uni.setNavigationBarTitle({
        title: "选择收货地址",
      });
    }
    this.loadAddresses();
  },
  methods: {
    async loadAddresses() {
      try {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 500));

        this.addresses = [
          {
            id: "addr001",
            name: "张三",
            phone: "138****8888",
            province: "北京市",
            city: "北京市",
            district: "朝阳区",
            detail: "三里屯街道工体北路8号院",
            isDefault: true,
          },
          {
            id: "addr002",
            name: "李四",
            phone: "139****9999",
            province: "上海市",
            city: "上海市",
            district: "浦东新区",
            detail: "陆家嘴金融贸易区世纪大道100号",
            isDefault: false,
          },
        ];
      } catch (error) {
        uni.showToast({
          title: "加载失败",
          icon: "none",
        });
      }
    },
    getFullAddress(address) {
      return `${address.province}${address.city}${address.district}${address.detail}`;
    },
    selectAddress(address) {
      if (this.selectMode) {
        // 选择地址模式，返回选中的地址
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        if (prevPage) {
          prevPage.$vm.selectedAddress = address;
        }
        uni.navigateBack();
      }
    },
    addAddress() {
      uni.navigateTo({
        url: "/packageUser/pages/address-edit/address-edit",
      });
    },
    editAddress(address) {
      uni.navigateTo({
        url: `/packageUser/pages/address-edit/address-edit?id=${address.id}`,
      });
    },
    deleteAddress(addressId) {
      uni.showModal({
        title: "确认删除",
        content: "确定要删除这个收货地址吗？",
        success: (res) => {
          if (res.confirm) {
            // 删除地址逻辑
            this.addresses = this.addresses.filter(
              (addr) => addr.id !== addressId
            );
            uni.showToast({
              title: "删除成功",
              icon: "success",
            });
          }
        },
      });
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding-bottom: 120rpx;
}

.address-list {
  padding: 20rpx;
}

.address-item {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.address-info {
  flex: 1;
  margin-right: 20rpx;
}

.address-header {
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
}

.contact-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-right: 20rpx;
}

.contact-phone {
  font-size: 26rpx;
  color: #666;
  margin-right: 20rpx;
}

.default-tag {
  background-color: #ff4757;
  color: #fff;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 10rpx;
}

.address-detail {
  font-size: 28rpx;
  color: #666;
  line-height: 1.5;
}

.address-actions {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.action-btn {
  padding: 12rpx 24rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  border: 1rpx solid #e5e5e5;
  min-width: 80rpx;
}

.edit-btn {
  background-color: #007aff;
  color: #fff;
  border-color: #007aff;
}

.delete-btn {
  background-color: #fff;
  color: #ff4757;
  border-color: #ff4757;
}

.add-button {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  padding: 20rpx;
  border-top: 1rpx solid #e5e5e5;
}

.add-address-btn {
  width: 100%;
  background-color: #007aff;
  color: #fff;
  border-radius: 20rpx;
  padding: 25rpx;
  font-size: 30rpx;
  font-weight: bold;
}
</style>
