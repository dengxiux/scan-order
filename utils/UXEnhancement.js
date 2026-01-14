/**
 * 用户体验增强工具类
 * 提供统一的用户反馈、加载状态、确认对话框等功能
 */
class UXEnhancement {
	/**
	 * 显示加载提示
	 * @param {String} text 加载文本
	 * @param {Boolean} mask 是否显示透明蒙层
	 */
	static showLoading(text = '加载中...', mask = true) {
		uni.showLoading({
			title: text,
			mask: mask
		})
	}
	
	/**
	 * 隐藏加载提示
	 */
	static hideLoading() {
		uni.hideLoading()
	}
	
	/**
	 * 显示成功提示
	 * @param {String} message 提示消息
	 * @param {Number} duration 显示时长
	 */
	static showSuccess(message, duration = 2000) {
		uni.showToast({
			title: message,
			icon: 'success',
			duration: duration,
			mask: true
		})
	}
	
	/**
	 * 显示错误提示
	 * @param {String} message 错误消息
	 * @param {Number} duration 显示时长
	 */
	static showError(message, duration = 3000) {
		uni.showToast({
			title: message,
			icon: 'none',
			duration: duration,
			mask: true
		})
	}
	
	/**
	 * 显示警告提示
	 * @param {String} message 警告消息
	 * @param {Number} duration 显示时长
	 */
	static showWarning(message, duration = 2500) {
		uni.showToast({
			title: message,
			icon: 'none',
			duration: duration,
			mask: true
		})
	}
	
	/**
	 * 显示信息提示
	 * @param {String} message 信息消息
	 * @param {Number} duration 显示时长
	 */
	static showInfo(message, duration = 2000) {
		uni.showToast({
			title: message,
			icon: 'none',
			duration: duration
		})
	}
	
	/**
	 * 显示确认对话框
	 * @param {Object} options 对话框选项
	 * @returns {Promise<Boolean>} 用户选择结果
	 */
	static showConfirm(options = {}) {
		const defaultOptions = {
			title: '提示',
			content: '确定要执行此操作吗？',
			confirmText: '确定',
			cancelText: '取消',
			confirmColor: '#007AFF',
			cancelColor: '#000000'
		}
		
		const finalOptions = { ...defaultOptions, ...options }
		
		return new Promise((resolve) => {
			uni.showModal({
				...finalOptions,
				success: (res) => {
					resolve(res.confirm)
				},
				fail: () => {
					resolve(false)
				}
			})
		})
	}
	
	/**
	 * 显示操作菜单
	 * @param {Array} itemList 菜单项数组
	 * @param {String} title 菜单标题
	 * @returns {Promise<Number>} 选择的菜单项索引
	 */
	static showActionSheet(itemList, title = '') {
		return new Promise((resolve, reject) => {
			uni.showActionSheet({
				itemList,
				title,
				success: (res) => {
					resolve(res.tapIndex)
				},
				fail: (error) => {
					reject(error)
				}
			})
		})
	}
	
	/**
	 * 防抖函数
	 * @param {Function} func 要防抖的函数
	 * @param {Number} delay 延迟时间
	 * @returns {Function} 防抖后的函数
	 */
	static debounce(func, delay = 300) {
		let timeoutId
		return function (...args) {
			clearTimeout(timeoutId)
			timeoutId = setTimeout(() => func.apply(this, args), delay)
		}
	}
	
	/**
	 * 节流函数
	 * @param {Function} func 要节流的函数
	 * @param {Number} delay 节流间隔
	 * @returns {Function} 节流后的函数
	 */
	static throttle(func, delay = 300) {
		let lastTime = 0
		return function (...args) {
			const now = Date.now()
			if (now - lastTime >= delay) {
				lastTime = now
				func.apply(this, args)
			}
		}
	}
	
	/**
	 * 页面跳转增强
	 * @param {String} url 跳转地址
	 * @param {Object} options 跳转选项
	 */
	static navigateTo(url, options = {}) {
		const defaultOptions = {
			animationType: 'pop-in',
			animationDuration: 300
		}
		
		uni.navigateTo({
			url,
			...defaultOptions,
			...options,
			fail: (error) => {
				console.error('页面跳转失败:', error)
				this.showError('页面跳转失败')
			}
		})
	}
	
	/**
	 * 页面重定向增强
	 * @param {String} url 重定向地址
	 */
	static redirectTo(url) {
		uni.redirectTo({
			url,
			fail: (error) => {
				console.error('页面重定向失败:', error)
				this.showError('页面跳转失败')
			}
		})
	}
	
	/**
	 * 切换到tabBar页面
	 * @param {String} url tabBar页面地址
	 */
	static switchTab(url) {
		uni.switchTab({
			url,
			fail: (error) => {
				console.error('切换tabBar失败:', error)
				this.showError('页面切换失败')
			}
		})
	}
	
	/**
	 * 返回上一页
	 * @param {Number} delta 返回层数
	 */
	static navigateBack(delta = 1) {
		uni.navigateBack({
			delta,
			fail: (error) => {
				console.error('页面返回失败:', error)
				// 如果返回失败，尝试跳转到首页
				this.switchTab('/pages/index/index')
			}
		})
	}
	
	/**
	 * 复制到剪贴板
	 * @param {String} data 要复制的数据
	 * @param {String} successMsg 成功提示消息
	 */
	static copyToClipboard(data, successMsg = '复制成功') {
		uni.setClipboardData({
			data,
			success: () => {
				this.showSuccess(successMsg)
			},
			fail: () => {
				this.showError('复制失败')
			}
		})
	}
	
	/**
	 * 震动反馈
	 * @param {String} type 震动类型 'short' | 'long'
	 */
	static vibrate(type = 'short') {
		if (type === 'long') {
			uni.vibrateLong()
		} else {
			uni.vibrateShort()
		}
	}
	
	/**
	 * 设置导航栏标题
	 * @param {String} title 标题文本
	 */
	static setNavigationBarTitle(title) {
		uni.setNavigationBarTitle({
			title,
			fail: (error) => {
				console.error('设置导航栏标题失败:', error)
			}
		})
	}
	
	/**
	 * 显示导航栏加载动画
	 */
	static showNavigationBarLoading() {
		uni.showNavigationBarLoading()
	}
	
	/**
	 * 隐藏导航栏加载动画
	 */
	static hideNavigationBarLoading() {
		uni.hideNavigationBarLoading()
	}
	
	/**
	 * 下拉刷新完成
	 */
	static stopPullDownRefresh() {
		uni.stopPullDownRefresh()
	}
	
	/**
	 * 页面滚动到指定位置
	 * @param {Number} scrollTop 滚动位置
	 * @param {Number} duration 滚动动画时长
	 */
	static pageScrollTo(scrollTop, duration = 300) {
		uni.pageScrollTo({
			scrollTop,
			duration
		})
	}
	
	/**
	 * 获取系统信息
	 * @returns {Promise<Object>} 系统信息对象
	 */
	static getSystemInfo() {
		return new Promise((resolve, reject) => {
			uni.getSystemInfo({
				success: resolve,
				fail: reject
			})
		})
	}
	
	/**
	 * 检查网络状态
	 * @returns {Promise<Object>} 网络状态对象
	 */
	static getNetworkType() {
		return new Promise((resolve, reject) => {
			uni.getNetworkType({
				success: resolve,
				fail: reject
			})
		})
	}
}

export default UXEnhancement