# 设计文档

## 概述

扫码点餐小程序是基于uni-app框架开发的跨平台应用，主要针对微信小程序平台。该应用将现有的uni-app项目改造为完整的餐厅数字化点餐解决方案，支持用户通过扫描二维码进入，完成从浏览菜单到下单的完整流程。

核心功能包括微信授权登录、商品分类浏览、购物车管理和个人中心，采用响应式设计确保在不同设备上的良好体验。

## 架构

### 整体架构
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   展示层 (UI)    │    │   业务逻辑层     │    │   数据存储层     │
│                 │    │                 │    │                 │
│ - Vue组件       │◄──►│ - Store管理     │◄──►│ - 本地存储      │
│ - 页面路由      │    │ - API服务       │    │ - 缓存管理      │
│ - 用户交互      │    │ - 业务规则      │    │ - 数据持久化    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 技术栈
- **前端框架**: uni-app (Vue 2.x)
- **状态管理**: Vuex
- **UI组件**: uni-ui + 自定义组件
- **存储**: uni.setStorage / uni.getStorage
- **网络请求**: uni.request
- **微信API**: 微信小程序原生API

### 目录结构
```
├── pages/                  # 页面目录
│   ├── index/             # 主页
│   ├── category/          # 分类页面
│   ├── cart/              # 购物车
│   ├── profile/           # 个人中心
│   └── product-detail/    # 商品详情
├── components/            # 组件目录
│   ├── product-card/      # 商品卡片
│   ├── cart-item/         # 购物车项
│   ├── auth-modal/        # 授权弹窗
│   ├── banner-swiper/     # 轮播图组件
│   ├── tab-bar/           # 底部导航
│   ├── empty-state/       # 空状态组件
│   ├── loading-state/     # 加载状态组件
│   ├── confirm-dialog/    # 确认对话框
│   └── product-spec/      # 商品规格选择
├── store/                 # 状态管理
│   ├── modules/
│   │   ├── user.js        # 用户模块
│   │   ├── cart.js        # 购物车模块
│   │   └── product.js     # 商品模块
│   └── index.js
├── api/                   # API服务
├── utils/                 # 工具函数
└── static/               # 静态资源
```

## 组件和接口

### 核心组件设计

#### 1. 用户认证组件 (AuthModal)
```javascript
// 组件接口
{
  props: {
    visible: Boolean,
    mode: String // 'login' | 'guest'
  },
  events: {
    'auth-success': Function,
    'auth-cancel': Function,
    'guest-continue': Function
  }
}
```

**设计决策**: 支持游客模式浏览，满足需求1中用户拒绝授权时仍可浏览商品的要求。授权组件采用弹窗形式，不阻断用户的基本浏览体验。

#### 4. 轮播图组件 (BannerSwiper)
```javascript
{
  props: {
    banners: Array,
    autoplay: Boolean,
    interval: Number
  },
  events: {
    'banner-click': Function
  }
}
```

**设计决策**: 独立的轮播图组件支持需求2中的主页轮播展示，可配置自动播放和点击跳转功能。

#### 5. 底部导航组件 (TabBar)
```javascript
{
  props: {
    activeTab: String,
    cartCount: Number
  },
  events: {
    'tab-change': Function
  }
}
```

**设计决策**: 自定义底部导航组件，支持购物车数量徽章显示，满足需求2中的4个tab导航要求。

#### 6. 空状态组件 (EmptyState)
```javascript
{
  props: {
    type: String, // 'cart' | 'category' | 'order'
    title: String,
    description: String,
    actionText: String
  },
  events: {
    'action-click': Function
  }
}
```

**设计决策**: 统一的空状态组件处理需求3和需求4中的空分类、空购物车等场景，提供友好的用户引导。

#### 2. 商品卡片组件 (ProductCard)
```javascript
{
  props: {
    product: {
      id: String,
      name: String,
      price: Number,
      image: String,
      description: String,
      category: String
    },
    showAddButton: Boolean
  },
  events: {
    'add-to-cart': Function,
    'product-click': Function
  }
}
```

#### 3. 购物车项组件 (CartItem)
```javascript
{
  props: {
    item: {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
      image: String
    },
    editable: Boolean
  },
  events: {
    'quantity-change': Function,
    'remove-item': Function
  }
}
```

#### 7. 加载状态组件 (LoadingState)
```javascript
{
  props: {
    type: String, // 'skeleton' | 'spinner' | 'dots'
    text: String,
    visible: Boolean
  }
}
```

**设计决策**: 统一的加载状态组件支持需求7中的用户体验要求，提供骨架屏和加载动画提升用户体验。

#### 8. 确认对话框组件 (ConfirmDialog)
```javascript
{
  props: {
    visible: Boolean,
    title: String,
    content: String,
    confirmText: String,
    cancelText: String
  },
  events: {
    'confirm': Function,
    'cancel': Function
  }
}
```

**设计决策**: 通用确认对话框组件满足需求7中关键操作确认的要求，如删除购物车商品、清空购物车等操作。

#### 9. 商品规格选择组件 (ProductSpec)
```javascript
{
  props: {
    product: Object,
    visible: Boolean,
    specs: Array // 规格选项
  },
  events: {
    'spec-selected': Function,
    'add-to-cart': Function,
    'close': Function
  }
}
```

**设计决策**: 支持需求4中添加商品到购物车时选择数量和规格的功能，提供灵活的商品配置选项。

### 状态管理接口

#### User Store
```javascript
{
  state: {
    isLoggedIn: Boolean,
    userInfo: {
      avatarUrl: String,
      nickName: String,
      openId: String
    },
    authStatus: String // 'pending' | 'authorized' | 'denied' | 'guest'
  },
  mutations: {
    SET_USER_INFO: Function,
    SET_AUTH_STATUS: Function,
    LOGOUT: Function
  },
  actions: {
    wxLogin: Function,
    getUserProfile: Function,
    logout: Function
  }
}
```

#### Cart Store
```javascript
{
  state: {
    items: Array,
    totalPrice: Number,
    totalQuantity: Number
  },
  mutations: {
    ADD_TO_CART: Function,
    UPDATE_QUANTITY: Function,
    REMOVE_FROM_CART: Function,
    CLEAR_CART: Function
  },
  actions: {
    addProduct: Function,
    updateQuantity: Function,
    removeProduct: Function,
    loadCartFromStorage: Function,
    saveCartToStorage: Function
  }
}
```

#### Product Store
```javascript
{
  state: {
    categories: Array,
    products: Array,
    currentCategory: String,
    banners: Array
  },
  mutations: {
    SET_CATEGORIES: Function,
    SET_PRODUCTS: Function,
    SET_CURRENT_CATEGORY: Function,
    SET_BANNERS: Function
  },
  actions: {
    loadCategories: Function,
    loadProducts: Function,
    loadBanners: Function
  }
}
```

### API接口设计

#### 商品相关API
```javascript
// 获取商品分类
GET /api/categories
Response: {
  code: Number,
  data: [{
    id: String,
    name: String,
    icon: String,
    sort: Number
  }]
}

// 获取商品列表
GET /api/products?categoryId={id}
Response: {
  code: Number,
  data: [{
    id: String,
    name: String,
    price: Number,
    image: String,
    description: String,
    categoryId: String
  }]
}

// 获取轮播图
GET /api/banners
Response: {
  code: Number,
  data: [{
    id: String,
    image: String,
    title: String,
    link: String
  }]
}
```

## 数据模型

### 用户数据模型
```javascript
const UserModel = {
  openId: String,        // 微信openId
  nickName: String,      // 用户昵称
  avatarUrl: String,     // 头像URL
  phone: String,         // 手机号（可选）
  createTime: Date,      // 创建时间
  lastLoginTime: Date    // 最后登录时间
}
```

### 商品数据模型
```javascript
const ProductModel = {
  id: String,           // 商品ID
  name: String,         // 商品名称
  price: Number,        // 价格（分）
  originalPrice: Number, // 原价（分）
  image: String,        // 商品图片
  images: Array,        // 商品图片集
  description: String,  // 商品描述
  categoryId: String,   // 分类ID
  status: Number,       // 状态：1-上架，0-下架
  sort: Number,         // 排序
  createTime: Date      // 创建时间
}
```

### 购物车数据模型
```javascript
const CartItemModel = {
  productId: String,    // 商品ID
  name: String,         // 商品名称
  price: Number,        // 单价
  quantity: Number,     // 数量
  image: String,        // 商品图片
  addTime: Date         // 添加时间
}
```

### 订单数据模型
```javascript
const OrderModel = {
  id: String,           // 订单ID
  userId: String,       // 用户ID
  items: Array,         // 订单项
  totalAmount: Number,  // 总金额
  status: Number,       // 订单状态
  createTime: Date,     // 创建时间
  remark: String        // 备注
}
```

## 数据持久化

### 本地存储策略
**设计决策**: 满足需求6中的数据持久化要求，确保用户购物车和登录状态在应用重启后保持不变。

```javascript
const StorageManager = {
  // 存储键名定义
  KEYS: {
    USER_INFO: 'user_info',
    CART_ITEMS: 'cart_items',
    AUTH_STATUS: 'auth_status',
    LAST_CATEGORY: 'last_category'
  },
  
  // 保存用户信息
  saveUserInfo(userInfo) {
    try {
      uni.setStorageSync(this.KEYS.USER_INFO, userInfo);
      uni.setStorageSync(this.KEYS.AUTH_STATUS, 'authorized');
    } catch (error) {
      console.error('保存用户信息失败:', error);
    }
  },
  
  // 获取用户信息
  getUserInfo() {
    try {
      return uni.getStorageSync(this.KEYS.USER_INFO);
    } catch (error) {
      console.error('获取用户信息失败:', error);
      return null;
    }
  },
  
  // 保存购物车数据
  saveCartItems(items) {
    try {
      uni.setStorageSync(this.KEYS.CART_ITEMS, items);
    } catch (error) {
      console.error('保存购物车失败:', error);
    }
  },
  
  // 获取购物车数据
  getCartItems() {
    try {
      return uni.getStorageSync(this.KEYS.CART_ITEMS) || [];
    } catch (error) {
      console.error('获取购物车失败:', error);
      return [];
    }
  },
  
  // 清除所有数据
  clearAll() {
    try {
      uni.clearStorageSync();
    } catch (error) {
      console.error('清除存储失败:', error);
    }
  }
}
```

### 数据同步机制
```javascript
const DataSync = {
  // 应用启动时恢复数据
  async restoreAppState() {
    const userInfo = StorageManager.getUserInfo();
    const cartItems = StorageManager.getCartItems();
    
    if (userInfo) {
      store.commit('user/SET_USER_INFO', userInfo);
      store.commit('user/SET_AUTH_STATUS', 'authorized');
    }
    
    if (cartItems.length > 0) {
      store.commit('cart/RESTORE_CART', cartItems);
    }
  },
  
  // 数据变更时自动保存
  watchStoreChanges() {
    store.watch(
      (state) => state.cart.items,
      (items) => StorageManager.saveCartItems(items),
      { deep: true }
    );
    
    store.watch(
      (state) => state.user.userInfo,
      (userInfo) => {
        if (userInfo) {
          StorageManager.saveUserInfo(userInfo);
        }
      },
      { deep: true }
    );
  }
}
```

## 响应式设计

### 屏幕适配策略
**设计决策**: 满足需求7中的响应式设计要求，确保在不同设备上的良好体验。

```javascript
const ResponsiveConfig = {
  // 屏幕断点定义
  breakpoints: {
    small: 375,   // iPhone SE
    medium: 414,  // iPhone 6/7/8 Plus
    large: 768    // iPad
  },
  
  // 动态计算尺寸
  getDynamicSize(baseSize) {
    const systemInfo = uni.getSystemInfoSync();
    const screenWidth = systemInfo.screenWidth;
    
    if (screenWidth <= this.breakpoints.small) {
      return baseSize * 0.9;
    } else if (screenWidth <= this.breakpoints.medium) {
      return baseSize;
    } else {
      return baseSize * 1.1;
    }
  }
}
```

### CSS适配方案
```scss
// 使用rpx单位实现响应式
.container {
  padding: 20rpx;
  
  @media (max-width: 375px) {
    padding: 16rpx;
  }
  
  @media (min-width: 768px) {
    padding: 24rpx;
  }
}

// 弹性布局适配
.product-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  
  .product-item {
    width: calc(50% - 10rpx);
    
    @media (min-width: 768px) {
      width: calc(33.33% - 10rpx);
    }
  }
}
```

### 用户体验优化
```javascript
const UXEnhancement = {
  // 加载状态管理
  showLoading(text = '加载中...') {
    uni.showLoading({
      title: text,
      mask: true
    });
  },
  
  hideLoading() {
    uni.hideLoading();
  },
  
  // 操作反馈
  showSuccess(message) {
    uni.showToast({
      title: message,
      icon: 'success',
      duration: 2000
    });
  },
  
  showError(message) {
    uni.showToast({
      title: message,
      icon: 'none',
      duration: 3000
    });
  },
  
  // 确认对话框
  showConfirm(options) {
    return new Promise((resolve) => {
      uni.showModal({
        title: options.title || '提示',
        content: options.content,
        confirmText: options.confirmText || '确定',
        cancelText: options.cancelText || '取消',
        success: (res) => {
          resolve(res.confirm);
        }
      });
    });
  }
}
```

## 错误处理

### 错误分类
1. **网络错误**: 请求超时、网络不可用
2. **授权错误**: 用户拒绝授权、授权过期
3. **业务错误**: 商品不存在、库存不足
4. **系统错误**: 存储失败、数据格式错误

### 错误处理策略
```javascript
const ErrorHandler = {
  // 网络错误处理
  handleNetworkError(error) {
    uni.showToast({
      title: '网络连接失败，请检查网络设置',
      icon: 'none'
    });
  },
  
  // 授权错误处理
  handleAuthError(error) {
    // 跳转到授权页面或显示授权弹窗
  },
  
  // 业务错误处理
  handleBusinessError(error) {
    uni.showToast({
      title: error.message || '操作失败',
      icon: 'none'
    });
  },
  
  // 全局错误处理
  handleGlobalError(error) {
    console.error('Global Error:', error);
    // 上报错误日志
  }
}
```

### 重试机制
```javascript
const RetryConfig = {
  maxRetries: 3,
  retryDelay: 1000,
  retryableErrors: ['NETWORK_ERROR', 'TIMEOUT']
}
```

## 测试策略

### 单元测试
- **组件测试**: 使用Vue Test Utils测试组件渲染和交互
- **Store测试**: 测试Vuex的mutations、actions和getters
- **工具函数测试**: 测试utils中的纯函数

### 集成测试
- **页面流程测试**: 测试完整的用户操作流程
- **API集成测试**: 测试前端与后端API的集成
- **存储集成测试**: 测试本地存储的读写操作

### 端到端测试
- **关键路径测试**: 从扫码进入到完成下单的完整流程
- **兼容性测试**: 在不同设备和微信版本上的测试
- **性能测试**: 页面加载速度和响应时间测试

### 测试工具
- **单元测试**: Jest + Vue Test Utils
- **端到端测试**: 微信开发者工具自动化测试
- **性能测试**: 微信小程序性能监控

### 测试数据管理
```javascript
const TestData = {
  mockUser: {
    openId: 'test_open_id',
    nickName: '测试用户',
    avatarUrl: 'https://example.com/avatar.jpg'
  },
  mockProducts: [
    {
      id: 'p001',
      name: '宫保鸡丁',
      price: 2800,
      image: 'https://example.com/product1.jpg',
      categoryId: 'c001'
    }
  ],
  mockCategories: [
    {
      id: 'c001',
      name: '热菜',
      icon: 'https://example.com/category1.jpg'
    }
  ]
}
```

### 测试覆盖率目标
- 代码覆盖率: ≥80%
- 分支覆盖率: ≥70%
- 函数覆盖率: ≥90%
- 行覆盖率: ≥85%