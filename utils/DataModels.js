/**
 * 数据模型定义
 * 定义应用中使用的各种数据结构
 */

/**
 * 用户数据模型
 */
export class UserModel {
	constructor(data = {}) {
		this.openId = data.openId || ''
		this.nickName = data.nickName || ''
		this.avatarUrl = data.avatarUrl || ''
		this.phone = data.phone || ''
		this.createTime = data.createTime || new Date()
		this.lastLoginTime = data.lastLoginTime || new Date()
	}
	
	// 验证用户数据完整性
	isValid() {
		return this.openId && this.nickName && this.avatarUrl
	}
	
	// 转换为存储格式
	toStorage() {
		return {
			openId: this.openId,
			nickName: this.nickName,
			avatarUrl: this.avatarUrl,
			phone: this.phone,
			createTime: this.createTime,
			lastLoginTime: this.lastLoginTime
		}
	}
}

/**
 * 商品数据模型
 */
export class ProductModel {
	constructor(data = {}) {
		this.id = data.id || ''
		this.name = data.name || ''
		this.price = data.price || 0 // 价格（分）
		this.originalPrice = data.originalPrice || 0 // 原价（分）
		this.image = data.image || ''
		this.images = data.images || []
		this.description = data.description || ''
		this.categoryId = data.categoryId || ''
		this.status = data.status || 1 // 1-上架，0-下架
		this.sort = data.sort || 0
		this.createTime = data.createTime || new Date()
	}
	
	// 获取格式化价格
	getFormattedPrice() {
		return (this.price / 100).toFixed(2)
	}
	
	// 获取格式化原价
	getFormattedOriginalPrice() {
		return this.originalPrice ? (this.originalPrice / 100).toFixed(2) : null
	}
	
	// 是否有优惠
	hasDiscount() {
		return this.originalPrice && this.originalPrice > this.price
	}
	
	// 获取折扣率
	getDiscountRate() {
		if (!this.hasDiscount()) return 0
		return Math.round((1 - this.price / this.originalPrice) * 100)
	}
}

/**
 * 购物车项数据模型
 */
export class CartItemModel {
	constructor(data = {}) {
		this.productId = data.productId || ''
		this.name = data.name || ''
		this.price = data.price || 0
		this.quantity = data.quantity || 1
		this.image = data.image || ''
		this.spec = data.spec || null // 规格选择
		this.addTime = data.addTime || new Date()
	}
	
	// 获取小计金额
	getSubtotal() {
		return this.price * this.quantity
	}
	
	// 获取格式化小计
	getFormattedSubtotal() {
		return (this.getSubtotal() / 100).toFixed(2)
	}
	
	// 获取规格描述
	getSpecDescription() {
		if (!this.spec) return ''
		return Object.values(this.spec).join('，')
	}
	
	// 验证数据有效性
	isValid() {
		return this.productId && this.name && this.price > 0 && this.quantity > 0
	}
}

/**
 * 订单数据模型
 */
export class OrderModel {
	constructor(data = {}) {
		this.id = data.id || ''
		this.userId = data.userId || ''
		this.items = data.items || []
		this.totalAmount = data.totalAmount || 0
		this.status = data.status || 1 // 1-待支付，2-已支付，3-已完成，4-已取消
		this.createTime = data.createTime || new Date()
		this.remark = data.remark || ''
		this.tableNumber = data.tableNumber || ''
	}
	
	// 获取订单状态文本
	getStatusText() {
		const statusMap = {
			1: '待支付',
			2: '已支付',
			3: '已完成',
			4: '已取消'
		}
		return statusMap[this.status] || '未知状态'
	}
	
	// 获取格式化总金额
	getFormattedTotalAmount() {
		return (this.totalAmount / 100).toFixed(2)
	}
	
	// 获取商品总数量
	getTotalQuantity() {
		return this.items.reduce((total, item) => total + item.quantity, 0)
	}
	
	// 计算总金额
	calculateTotalAmount() {
		this.totalAmount = this.items.reduce((total, item) => {
			return total + (item.price * item.quantity)
		}, 0)
		return this.totalAmount
	}
}

/**
 * 商品分类数据模型
 */
export class CategoryModel {
	constructor(data = {}) {
		this.id = data.id || ''
		this.name = data.name || ''
		this.icon = data.icon || ''
		this.sort = data.sort || 0
		this.status = data.status || 1 // 1-启用，0-禁用
	}
}

/**
 * 轮播图数据模型
 */
export class BannerModel {
	constructor(data = {}) {
		this.id = data.id || ''
		this.image = data.image || ''
		this.title = data.title || ''
		this.link = data.link || ''
		this.sort = data.sort || 0
		this.status = data.status || 1 // 1-启用，0-禁用
	}
}

/**
 * 数据模型工厂
 */
export class ModelFactory {
	static createUser(data) {
		return new UserModel(data)
	}
	
	static createProduct(data) {
		return new ProductModel(data)
	}
	
	static createCartItem(data) {
		return new CartItemModel(data)
	}
	
	static createOrder(data) {
		return new OrderModel(data)
	}
	
	static createCategory(data) {
		return new CategoryModel(data)
	}
	
	static createBanner(data) {
		return new BannerModel(data)
	}
}