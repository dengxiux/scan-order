/**
 * 本地存储管理工具类
 * 提供用户信息、购物车数据等的本地存储功能
 */
class StorageManager {
	// 存储键名定义
	static KEYS = {
		USER_INFO: 'user_info',
		CART_ITEMS: 'cart_items',
		AUTH_STATUS: 'auth_status',
		LAST_CATEGORY: 'last_category'
	}
	
	/**
	 * 保存用户信息
	 * @param {Object} userInfo 用户信息对象
	 */
	static saveUserInfo(userInfo) {
		try {
			uni.setStorageSync(this.KEYS.USER_INFO, userInfo)
			uni.setStorageSync(this.KEYS.AUTH_STATUS, 'authorized')
			console.log('用户信息保存成功')
		} catch (error) {
			console.error('保存用户信息失败:', error)
		}
	}
	
	/**
	 * 获取用户信息
	 * @returns {Object|null} 用户信息对象或null
	 */
	static getUserInfo() {
		try {
			return uni.getStorageSync(this.KEYS.USER_INFO)
		} catch (error) {
			console.error('获取用户信息失败:', error)
			return null
		}
	}
	
	/**
	 * 清除用户信息
	 */
	static clearUserInfo() {
		try {
			uni.removeStorageSync(this.KEYS.USER_INFO)
			uni.removeStorageSync(this.KEYS.AUTH_STATUS)
			console.log('用户信息清除成功')
		} catch (error) {
			console.error('清除用户信息失败:', error)
		}
	}
	
	/**
	 * 保存购物车数据
	 * @param {Array} items 购物车商品数组
	 */
	static saveCartItems(items) {
		try {
			uni.setStorageSync(this.KEYS.CART_ITEMS, items)
			console.log('购物车数据保存成功')
		} catch (error) {
			console.error('保存购物车失败:', error)
		}
	}
	
	/**
	 * 获取购物车数据
	 * @returns {Array} 购物车商品数组
	 */
	static getCartItems() {
		try {
			return uni.getStorageSync(this.KEYS.CART_ITEMS) || []
		} catch (error) {
			console.error('获取购物车失败:', error)
			return []
		}
	}
	
	/**
	 * 清除购物车数据
	 */
	static clearCartItems() {
		try {
			uni.removeStorageSync(this.KEYS.CART_ITEMS)
			console.log('购物车数据清除成功')
		} catch (error) {
			console.error('清除购物车失败:', error)
		}
	}
	
	/**
	 * 保存最后选择的分类
	 * @param {String} categoryId 分类ID
	 */
	static saveLastCategory(categoryId) {
		try {
			uni.setStorageSync(this.KEYS.LAST_CATEGORY, categoryId)
		} catch (error) {
			console.error('保存分类失败:', error)
		}
	}
	
	/**
	 * 获取最后选择的分类
	 * @returns {String|null} 分类ID或null
	 */
	static getLastCategory() {
		try {
			return uni.getStorageSync(this.KEYS.LAST_CATEGORY)
		} catch (error) {
			console.error('获取分类失败:', error)
			return null
		}
	}
	
	/**
	 * 获取授权状态
	 * @returns {String} 授权状态
	 */
	static getAuthStatus() {
		try {
			return uni.getStorageSync(this.KEYS.AUTH_STATUS) || 'pending'
		} catch (error) {
			console.error('获取授权状态失败:', error)
			return 'pending'
		}
	}
	
	/**
	 * 清除所有数据
	 */
	static clearAll() {
		try {
			uni.clearStorageSync()
			console.log('所有存储数据清除成功')
		} catch (error) {
			console.error('清除存储失败:', error)
		}
	}
	
	/**
	 * 获取存储使用情况
	 * @returns {Object} 存储信息对象
	 */
	static getStorageInfo() {
		try {
			return uni.getStorageInfoSync()
		} catch (error) {
			console.error('获取存储信息失败:', error)
			return {
				keys: [],
				currentSize: 0,
				limitSize: 0
			}
		}
	}
}

export default StorageManager