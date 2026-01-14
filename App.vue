<script>
import DataSync from "@/utils/DataSync";
import ErrorHandler from "@/utils/ErrorHandler";

export default {
  onLaunch() {
    console.log("扫码点餐小程序启动");
    // 初始化逻辑已在main.js中处理
  },

  onShow() {
    console.log("App Show");
    // 应用从后台进入前台时，可以进行数据同步
    this.$store.dispatch("cart/loadCartFromStorage");
  },

  onHide() {
    console.log("App Hide");
    // 应用进入后台时，备份数据
    DataSync.backupData();
  },

  onError(error) {
    console.error("App Error:", error);
    ErrorHandler.handleGlobalError(error, "App Error");
  },

  globalData: {
    version: "1.0.0",
  },
};
</script>

<style lang="scss">
@import "@/uni_modules/uni-scss/index.scss";
/* #ifndef APP-PLUS-NVUE */
/* uni.css - 通用组件、模板样式库，可以当作一套ui库应用 */
@import "./common/uni.css";
@import "@/static/customicons.css";
/* H5 兼容 pc 所需 */
/* #ifdef H5 */
@media screen and (min-width: 768px) {
  body {
    overflow-y: scroll;
  }
}

/* 顶栏通栏样式 */
/* .uni-top-window {
	    left: 0;
	    right: 0;
	} */

uni-page-body {
  background-color: #f5f5f5 !important;
  min-height: 100% !important;
  height: auto !important;
}

.uni-top-window uni-tabbar .uni-tabbar {
  background-color: #fff !important;
}

.uni-app--showleftwindow .hideOnPc {
  display: none !important;
}

/* #endif */

/* 以下样式用于 hello uni-app 演示所需 */
page {
  background-color: #efeff4;
  height: 100%;
  font-size: 28rpx;
  /* line-height: 1.8; */
}

.fix-pc-padding {
  padding: 0 50px;
}

.uni-header-logo {
  padding: 30rpx;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 10rpx;
}

.uni-header-image {
  width: 100px;
  height: 100px;
}

.uni-hello-text {
  color: #7a7e83;
}

.uni-hello-addfile {
  text-align: center;
  line-height: 300rpx;
  background: #fff;
  padding: 50rpx;
  margin-top: 10px;
  font-size: 38rpx;
  color: #808080;
}

/* #endif*/
</style>
