# 扫码点餐小程序

基于 uni-app 框架开发的扫码点餐小程序，支持微信小程序平台。用户可以通过扫描二维码进入小程序，浏览菜单，添加商品到购物车并完成订餐。

## 功能特性

### 🔐 用户认证
- 微信授权登录
- 游客模式浏览
- 用户信息本地存储
- 自动登录状态恢复

### 🏠 主页展示
- 轮播图展示特色菜品
- 底部 tabBar 导航
- 响应式设计适配

### 📋 商品分类
- 商品分类展示
- 商品列表浏览
- 商品搜索和筛选
- 空状态友好提示

### 🛒 购物车管理
- 添加商品到购物车
- 修改商品数量
- 删除购物车商品
- 实时计算总价
- 购物车数据持久化

### 👤 个人中心
- 用户信息展示
- 订单历史查看
- 退出登录功能

### 📱 用户体验
- 骨架屏加载效果
- 操作反馈提示
- 确认对话框
- 错误处理机制
- 响应式布局

## 技术架构

### 前端框架
- **uni-app**: 跨平台开发框架
- **Vue 2.x**: 渐进式 JavaScript 框架
- **Vuex**: 状态管理

### 核心模块

#### 页面结构
```
pages/
├── index/           # 主页
├── category/        # 分类页面
├── cart/           # 购物车
├── profile/        # 个人中心
└── product-detail/ # 商品详情
```

#### 组件库
```
components/
├── banner-swiper/   # 轮播图组件
├── product-card/    # 商品卡片
├── cart-item/       # 购物车项
├── auth-modal/      # 授权弹窗
├── empty-state/     # 空状态组件
├── loading-state/   # 加载状态
├── product-spec/    # 商品规格选择
└── confirm-dialog/  # 确认对话框
```

#### 状态管理
```
store/
├── modules/
│   ├── user.js      # 用户模块
│   ├── cart.js      # 购物车模块
│   └── product.js   # 商品模块
└── index.js
```

#### 工具函数
```
utils/
├── StorageManager.js    # 存储管理
├── DataSync.js         # 数据同步
├── ErrorHandler.js     # 错误处理
├── UXEnhancement.js    # 用户体验增强
├── DataModels.js       # 数据模型
└── ResponsiveConfig.js # 响应式配置
```

## 数据流设计

### 用户认证流程
1. 用户进入小程序
2. 检查本地登录状态
3. 未登录显示授权弹窗
4. 用户授权后获取微信信息
5. 保存用户信息到本地和 Vuex

### 购物车流程
1. 用户浏览商品
2. 选择商品规格和数量
3. 添加到购物车
4. 实时更新购物车状态
5. 自动保存到本地存储

### 数据持久化
- 用户信息：`uni.setStorageSync('user_info')`
- 购物车数据：`uni.setStorageSync('cart_items')`
- 分类选择：`uni.setStorageSync('last_category')`

## 核心功能实现

### 1. 微信授权登录

```javascript
// AuthModal.vue
async onAuth() {
  try {
    const loginRes = await uni.login({ provider: 'weixin' })
    const userRes = await uni.getUserProfile({ desc: '用于完善用户资料' })
    
    this.$store.dispatch('user/setUserInfo', {
      ...userRes.userInfo,
      openId: loginRes.code
    })
    
    this.$emit('auth-success', userRes.userInfo)
  } catch (error) {
    this.$emit('auth-cancel')
  }
}
```

### 2. 购物车管理

```javascript
// store/modules/cart.js
mutations: {
  ADD_TO_CART(state, product) {
    const existingItem = state.items.find(item => 
      item.productId === product.id
    )
    
    if (existingItem) {
      existingItem.quantity += product.quantity || 1
    } else {
      state.items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity || 1
      })
    }
  }
}
```

### 3. 数据同步机制

```javascript
// utils/DataSync.js
static async restoreAppState(store) {
  const userInfo = StorageManager.getUserInfo()
  if (userInfo) {
    store.commit('user/SET_USER_INFO', userInfo)
  }
  
  const cartItems = StorageManager.getCartItems()
  if (cartItems.length > 0) {
    store.commit('cart/RESTORE_CART', cartItems)
  }
}
```

### 4. 响应式设计

```javascript
// utils/ResponsiveConfig.js
getDynamicSize(baseSize) {
  const screenType = this.getScreenType()
  
  switch (screenType) {
    case 'xs': return baseSize * 0.85
    case 'sm': return baseSize * 0.9
    case 'md': return baseSize
    case 'lg': return baseSize * 1.1
    case 'xl': return baseSize * 1.2
  }
}
```

## 使用说明

### 开发环境
1. 安装 HBuilderX
2. 导入项目
3. 运行到微信开发者工具

### 项目配置
1. 配置微信小程序 AppID
2. 设置服务器域名
3. 配置支付参数（如需要）

### 自定义配置
- 修改 `pages.json` 中的页面配置
- 调整 `store/modules/product.js` 中的模拟数据
- 自定义主题色和样式

## 扩展功能

### 已实现的核心功能
- ✅ 用户认证与授权
- ✅ 主页展示与导航
- ✅ 商品分类与展示
- ✅ 购物车管理
- ✅ 个人中心
- ✅ 数据持久化
- ✅ 响应式设计与用户体验

### 可扩展功能
- 🔄 订单管理系统
- 🔄 支付功能集成
- 🔄 商品评价系统
- 🔄 优惠券功能
- 🔄 会员积分系统
- 🔄 商家后台管理

## 性能优化

### 已实现的优化
- 组件懒加载
- 图片懒加载占位
- 骨架屏加载效果
- 数据缓存机制
- 错误边界处理

### 建议的优化
- 接口请求缓存
- 图片压缩和 CDN
- 分包加载
- 预加载关键资源

## 注意事项

1. **微信授权**：需要在微信公众平台配置域名白名单
2. **数据存储**：本地存储有大小限制，注意数据清理
3. **网络请求**：需要配置合法域名
4. **支付功能**：需要申请微信支付商户号

## 开发规范

### 代码规范
- 使用 ES6+ 语法
- 组件名使用 PascalCase
- 文件名使用 kebab-case
- 变量名使用 camelCase

### 提交规范
- feat: 新功能
- fix: 修复问题
- docs: 文档更新
- style: 代码格式调整
- refactor: 代码重构

## 许可证

MIT License

## 联系方式

如有问题或建议，请提交 Issue 或 Pull Request。