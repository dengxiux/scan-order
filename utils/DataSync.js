import StorageManager from './StorageManager'

/**
 * 数据同步机制
 * 处理应用启动时的数据恢复和数据变更时的自动保存
 */
class DataSync {
	/**
	 * 应用启动时恢复数据
	 */
	static async restoreAppState(store) {
		try {
			console.log('开始恢复应用状态...')
			
			if (!store) {
				console.warn('Store未传入，跳过数据恢复')
				return
			}
			
			// 恢复用户信息
			const userInfo = StorageManager.getUserInfo()
			if (userInfo && userInfo.openId) {
				store.commit('user/SET_USER_INFO', userInfo)
				console.log('用户信息恢复成功')
			}
			
			// 恢复购物车数据
			const cartItems = StorageManager.getCartItems()
			if (cartItems.length > 0) {
				store.commit('cart/RESTORE_CART', cartItems)
				console.log('购物车数据恢复成功，商品数量:', cartItems.length)
			}
			
			// 恢复最后选择的分类
			const lastCategory = StorageManager.getLastCategory()
			if (lastCategory) {
				store.commit('product/SET_CURRENT_CATEGORY', lastCategory)
				console.log('分类选择恢复成功:', lastCategory)
			}
			
			console.log('应用状态恢复完成')
		} catch (error) {
			console.error('恢复应用状态失败:', error)
		}
	}
	
	/**
	 * 监听store变化并自动保存
	 */
	static watchStoreChanges(store) {
		if (!store) {
			console.warn('Store未传入，跳过监听设置')
			return
		}
		
		// 监听购物车变化
		store.watch(
			(state) => state.cart.items,
			(items) => {
				StorageManager.saveCartItems(items)
			},
			{ deep: true }
		)
		
		// 监听用户信息变化
		store.watch(
			(state) => state.user.userInfo,
			(userInfo) => {
				if (userInfo && userInfo.openId) {
					StorageManager.saveUserInfo(userInfo)
				}
			},
			{ deep: true }
		)
		
		// 监听分类选择变化
		store.watch(
			(state) => state.product.currentCategory,
			(categoryId) => {
				if (categoryId) {
					StorageManager.saveLastCategory(categoryId)
				}
			}
		)
		
		console.log('Store变化监听已启动')
	}
	
	/**
	 * 数据完整性检查
	 */
	static validateData() {
		try {
			const storageInfo = StorageManager.getStorageInfo()
			console.log('存储使用情况:', storageInfo)
			
			// 检查用户数据
			const userInfo = StorageManager.getUserInfo()
			if (userInfo) {
				const requiredFields = ['nickName', 'avatarUrl']
				const isValid = requiredFields.every(field => userInfo[field])
				if (!isValid) {
					console.warn('用户数据不完整，建议重新登录')
					StorageManager.clearUserInfo()
				}
			}
			
			// 检查购物车数据
			const cartItems = StorageManager.getCartItems()
			if (cartItems.length > 0) {
				const validItems = cartItems.filter(item => 
					item.productId && item.name && item.price && item.quantity > 0
				)
				
				if (validItems.length !== cartItems.length) {
					console.warn('购物车数据存在异常，已清理无效数据')
					StorageManager.saveCartItems(validItems)
				}
			}
			
			return true
		} catch (error) {
			console.error('数据验证失败:', error)
			return false
		}
	}
	
	/**
	 * 清理过期数据
	 */
	static cleanExpiredData() {
		try {
			const cartItems = StorageManager.getCartItems()
			const now = new Date()
			const expiredTime = 7 * 24 * 60 * 60 * 1000 // 7天
			
			// 清理超过7天的购物车数据
			const validItems = cartItems.filter(item => {
				if (!item.addTime) return true
				const addTime = new Date(item.addTime)
				return (now - addTime) < expiredTime
			})
			
			if (validItems.length !== cartItems.length) {
				StorageManager.saveCartItems(validItems)
				console.log('已清理过期购物车数据')
			}
		} catch (error) {
			console.error('清理过期数据失败:', error)
		}
	}
	
	/**
	 * 数据备份
	 */
	static backupData() {
		try {
			const backupData = {
				userInfo: StorageManager.getUserInfo(),
				cartItems: StorageManager.getCartItems(),
				lastCategory: StorageManager.getLastCategory(),
				timestamp: new Date().toISOString()
			}
			
			uni.setStorageSync('data_backup', backupData)
			console.log('数据备份成功')
			return true
		} catch (error) {
			console.error('数据备份失败:', error)
			return false
		}
	}
	
	/**
	 * 数据恢复
	 */
	static restoreFromBackup() {
		try {
			const backupData = uni.getStorageSync('data_backup')
			if (!backupData) {
				console.log('没有找到备份数据')
				return false
			}
			
			// 恢复用户信息
			if (backupData.userInfo) {
				StorageManager.saveUserInfo(backupData.userInfo)
			}
			
			// 恢复购物车
			if (backupData.cartItems) {
				StorageManager.saveCartItems(backupData.cartItems)
			}
			
			// 恢复分类选择
			if (backupData.lastCategory) {
				StorageManager.saveLastCategory(backupData.lastCategory)
			}
			
			console.log('数据恢复成功')
			return true
		} catch (error) {
			console.error('数据恢复失败:', error)
			return false
		}
	}
}

export default DataSync