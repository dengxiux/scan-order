<template>
  <view class="container">
    <view class="form-content">
      <view class="form-section">
        <view class="form-item">
          <text class="form-label">收货人</text>
          <input
            class="form-input"
            placeholder="请输入收货人姓名"
            v-model="formData.name"
            maxlength="20"
          />
        </view>

        <view class="form-item">
          <text class="form-label">手机号</text>
          <input
            class="form-input"
            placeholder="请输入手机号"
            v-model="formData.phone"
            type="number"
            maxlength="11"
          />
        </view>
      </view>

      <view class="form-section">
        <view class="form-item region-item" @click="chooseRegion">
          <text class="form-label">所在地区</text>
          <view class="region-value">
            <text v-if="regionText" class="region-text">{{ regionText }}</text>
            <text v-else class="region-placeholder">请选择省市区</text>
            <text class="arrow">></text>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">详细地址</text>
          <textarea
            class="form-textarea"
            placeholder="街道、楼牌号等详细信息"
            v-model="formData.detail"
            maxlength="100"
          />
        </view>
      </view>

      <view class="form-section">
        <view class="form-item switch-item">
          <text class="form-label">设为默认地址</text>
          <switch
            :checked="formData.isDefault"
            @change="onDefaultChange"
            color="#007AFF"
          />
        </view>
      </view>
    </view>

    <view class="button-section">
      <button class="save-btn" @click="saveAddress">
        {{ isEdit ? "保存修改" : "保存地址" }}
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isEdit: false,
      addressId: "",
      formData: {
        name: "",
        phone: "",
        province: "",
        city: "",
        district: "",
        detail: "",
        isDefault: false,
      },
    };
  },
  computed: {
    regionText() {
      const { province, city, district } = this.formData;
      if (province && city && district) {
        return `${province} ${city} ${district}`;
      }
      return "";
    },
    isFormValid() {
      const { name, phone, province, city, district, detail } = this.formData;
      return (
        name.trim() &&
        phone.trim() &&
        /^1[3-9]\d{9}$/.test(phone) &&
        province &&
        city &&
        district &&
        detail.trim()
      );
    },
  },
  onLoad(options) {
    if (options.id) {
      this.isEdit = true;
      this.addressId = options.id;
      this.loadAddressDetail();
      uni.setNavigationBarTitle({
        title: "编辑地址",
      });
    } else {
      uni.setNavigationBarTitle({
        title: "新增地址",
      });
    }
  },
  methods: {
    async loadAddressDetail() {
      try {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 500));

        // 模拟获取地址详情
        this.formData = {
          name: "张三",
          phone: "13888888888",
          province: "北京市",
          city: "北京市",
          district: "朝阳区",
          detail: "三里屯街道工体北路8号院",
          isDefault: true,
        };
      } catch (error) {
        uni.showToast({
          title: "加载失败",
          icon: "none",
        });
      }
    },
    chooseRegion() {
      // 使用uni-app的地区选择器
      uni.chooseLocation({
        success: (res) => {
          // 这里需要根据实际情况解析地址
          // 简化处理，实际项目中需要调用地址解析API
          this.formData.province = "北京市";
          this.formData.city = "北京市";
          this.formData.district = "朝阳区";
        },
        fail: () => {
          // 如果地图选择失败，使用picker选择器
          this.showRegionPicker();
        },
      });
    },
    showRegionPicker() {
      // 简化的地区选择，实际项目中应该使用完整的省市区数据
      const regions = [
        ["北京市", "上海市", "广东省", "浙江省"],
        ["北京市", "上海市", "广州市", "杭州市"],
        ["朝阳区", "浦东新区", "天河区", "西湖区"],
      ];

      uni.showActionSheet({
        itemList: [
          "北京市 北京市 朝阳区",
          "上海市 上海市 浦东新区",
          "广东省 广州市 天河区",
        ],
        success: (res) => {
          const selected = res.tapIndex;
          if (selected === 0) {
            this.formData.province = "北京市";
            this.formData.city = "北京市";
            this.formData.district = "朝阳区";
          } else if (selected === 1) {
            this.formData.province = "上海市";
            this.formData.city = "上海市";
            this.formData.district = "浦东新区";
          } else if (selected === 2) {
            this.formData.province = "广东省";
            this.formData.city = "广州市";
            this.formData.district = "天河区";
          }
        },
      });
    },
    onDefaultChange(e) {
      this.formData.isDefault = e.detail.value;
    },
    async saveAddress() {
      if (!this.isFormValid) {
        uni.showToast({
          title: "请完善地址信息",
          icon: "none",
        });
        return;
      }

      uni.showLoading({
        title: this.isEdit ? "保存中..." : "添加中...",
      });

      try {
        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1500));

        uni.hideLoading();
        uni.showToast({
          title: this.isEdit ? "修改成功" : "添加成功",
          icon: "success",
        });

        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      } catch (error) {
        uni.hideLoading();
        uni.showToast({
          title: "保存失败，请重试",
          icon: "none",
        });
      }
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

.form-content {
  padding: 20rpx;
}

.form-section {
  background-color: #fff;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.form-item {
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f5f5;
  display: flex;
  align-items: center;
}

.form-item:last-child {
  border-bottom: none;
}

.form-label {
  font-size: 28rpx;
  color: #333;
  min-width: 160rpx;
  margin-right: 20rpx;
}

.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.form-textarea {
  flex: 1;
  min-height: 120rpx;
  font-size: 28rpx;
  color: #333;
  line-height: 1.5;
}

.region-item {
  align-items: center;
}

.region-value {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.region-text {
  font-size: 28rpx;
  color: #333;
}

.region-placeholder {
  font-size: 28rpx;
  color: #999;
}

.arrow {
  font-size: 24rpx;
  color: #999;
}

.switch-item {
  justify-content: space-between;
}

.button-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  padding: 20rpx;
  border-top: 1rpx solid #e5e5e5;
}

.save-btn {
  width: 100%;
  background-color: #007aff;
  color: #fff;
  border-radius: 20rpx;
  padding: 25rpx;
  font-size: 30rpx;
  font-weight: bold;
}

.save-btn:disabled {
  background-color: #ccc;
  color: #999;
}
</style>
