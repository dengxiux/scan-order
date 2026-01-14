<template>
  <view class="container">
    <view class="feedback-form">
      <view class="form-section">
        <text class="section-title">反馈类型</text>
        <view class="type-options">
          <view
            v-for="type in feedbackTypes"
            :key="type.key"
            class="type-option"
            :class="{ active: selectedType === type.key }"
            @click="selectType(type.key)"
          >
            {{ type.name }}
          </view>
        </view>
      </view>

      <view class="form-section">
        <text class="section-title">问题描述</text>
        <textarea
          class="feedback-textarea"
          placeholder="请详细描述您遇到的问题或建议..."
          v-model="feedbackContent"
          maxlength="500"
        />
        <text class="char-count">{{ feedbackContent.length }}/500</text>
      </view>

      <view class="form-section">
        <text class="section-title">联系方式（选填）</text>
        <input
          class="contact-input"
          placeholder="请输入您的手机号或邮箱"
          v-model="contactInfo"
        />
      </view>

      <view class="form-section">
        <text class="section-title">上传图片（选填）</text>
        <view class="image-upload">
          <view
            v-for="(image, index) in uploadedImages"
            :key="index"
            class="image-item"
          >
            <image :src="image" class="uploaded-image" />
            <text class="remove-image" @click="removeImage(index)">×</text>
          </view>
          <view
            v-if="uploadedImages.length < 3"
            class="upload-btn"
            @click="chooseImage"
          >
            <text class="upload-icon">+</text>
            <text class="upload-text">添加图片</text>
          </view>
        </view>
        <text class="upload-tip">最多上传3张图片，每张不超过5MB</text>
      </view>
    </view>

    <view class="submit-section">
      <button class="submit-btn" :disabled="!canSubmit" @click="submitFeedback">
        提交反馈
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      selectedType: "",
      feedbackContent: "",
      contactInfo: "",
      uploadedImages: [],
      feedbackTypes: [
        { key: "bug", name: "功能异常" },
        { key: "suggestion", name: "功能建议" },
        { key: "ui", name: "界面问题" },
        { key: "performance", name: "性能问题" },
        { key: "other", name: "其他问题" },
      ],
    };
  },
  computed: {
    canSubmit() {
      return this.selectedType && this.feedbackContent.trim().length >= 10;
    },
  },
  methods: {
    selectType(type) {
      this.selectedType = type;
    },
    chooseImage() {
      uni.chooseImage({
        count: 3 - this.uploadedImages.length,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          this.uploadedImages.push(...res.tempFilePaths);
        },
      });
    },
    removeImage(index) {
      this.uploadedImages.splice(index, 1);
    },
    async submitFeedback() {
      if (!this.canSubmit) {
        uni.showToast({
          title: "请完善反馈信息",
          icon: "none",
        });
        return;
      }

      uni.showLoading({
        title: "提交中...",
      });

      try {
        // 模拟提交反馈
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const feedbackData = {
          type: this.selectedType,
          content: this.feedbackContent,
          contact: this.contactInfo,
          images: this.uploadedImages,
          timestamp: new Date().toISOString(),
        };

        console.log("反馈数据:", feedbackData);

        uni.hideLoading();
        uni.showToast({
          title: "反馈提交成功",
          icon: "success",
        });

        // 重置表单
        this.resetForm();

        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      } catch (error) {
        uni.hideLoading();
        uni.showToast({
          title: "提交失败，请重试",
          icon: "none",
        });
      }
    },
    resetForm() {
      this.selectedType = "";
      this.feedbackContent = "";
      this.contactInfo = "";
      this.uploadedImages = [];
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

.feedback-form {
  padding: 20rpx;
}

.form-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.type-options {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.type-option {
  padding: 15rpx 25rpx;
  background-color: #f5f5f5;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #666;
  border: 2rpx solid transparent;
}

.type-option.active {
  background-color: #e8f4ff;
  color: #007aff;
  border-color: #007aff;
}

.feedback-textarea {
  width: 100%;
  min-height: 200rpx;
  padding: 20rpx;
  background-color: #f8f8f8;
  border-radius: 10rpx;
  font-size: 28rpx;
  line-height: 1.5;
  margin-bottom: 10rpx;
}

.char-count {
  font-size: 24rpx;
  color: #999;
  text-align: right;
  display: block;
}

.contact-input {
  width: 100%;
  height: 80rpx;
  padding: 0 20rpx;
  background-color: #f8f8f8;
  border-radius: 10rpx;
  font-size: 28rpx;
}

.image-upload {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  margin-bottom: 10rpx;
}

.image-item {
  position: relative;
  width: 150rpx;
  height: 150rpx;
}

.uploaded-image {
  width: 100%;
  height: 100%;
  border-radius: 10rpx;
}

.remove-image {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  width: 40rpx;
  height: 40rpx;
  background-color: #ff4757;
  color: #fff;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
}

.upload-btn {
  width: 150rpx;
  height: 150rpx;
  border: 2rpx dashed #ccc;
  border-radius: 10rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f8f8f8;
}

.upload-icon {
  font-size: 40rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.upload-text {
  font-size: 24rpx;
  color: #999;
}

.upload-tip {
  font-size: 24rpx;
  color: #999;
}

.submit-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  padding: 20rpx;
  border-top: 1rpx solid #e5e5e5;
}

.submit-btn {
  width: 100%;
  background-color: #007aff;
  color: #fff;
  border-radius: 20rpx;
  padding: 25rpx;
  font-size: 30rpx;
  font-weight: bold;
}

.submit-btn:disabled {
  background-color: #ccc;
  color: #999;
}
</style>
