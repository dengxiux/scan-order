/**
 * 全局错误处理器
 * 统一处理应用中的各种错误类型
 */
class ErrorHandler {
	/**
	 * 错误类型定义
	 */
	static ERROR_TYPES = {
		NETWORK_ERROR: 'NETWORK_ERROR',
		AUTH_ERROR: 'AUTH_ERROR',
		BUSINESS_ERROR: 'BUSINESS_ERROR',
		SYSTEM_ERROR: 'SYSTEM_ERROR',
		VALIDATION_ERROR: 'VALIDATION_ERROR'
	}
	
	/**
	 * 网络错误处理
	 * @param {Object} error 错误对象
	 */
	static handleNetworkError(error) {
		console.error('网络错误:', error)
		
		let message = '网络连接失败，请检查网络设置'
		
		if (error.statusCode) {
			switch (error.statusCode) {
				case 400:
					message = '请求参数错误'
					break
				case 401:
					message = '未授权，请重新登录'
					break
				case 403:
					message = '访问被拒绝'
					break
				case 404:
					message = '请求的资源不存在'
					break
				case 500:
					message = '服务器内部错误'
					break
				case 502:
					message = '网关错误'
					break
				case 503:
					message = '服务暂时不可用'
					break
				default:
					message = `网络错误 (${error.statusCode})`
			}
		}
		
		uni.showToast({
			title: message,
			icon: 'none',
			duration: 3000
		})
		
		// 上报错误
		this.reportError({
			type: this.ERROR_TYPES.NETWORK_ERROR,
			message,
			error
		})
	}
	
	/**
	 * 授权错误处理
	 * @param {Object} error 错误对象
	 */
	static handleAuthError(error) {
		console.error('授权错误:', error)
		
		let message = '授权失败，请重新登录'
		
		if (error.errMsg) {
			if (error.errMsg.includes('deny')) {
				message = '用户拒绝授权'
			} else if (error.errMsg.includes('fail')) {
				message = '授权失败，请稍后重试'
			}
		}
		
		uni.showModal({
			title: '授权提示',
			content: message,
			showCancel: false,
			confirmText: '确定'
		})
		
		// 清除用户状态
		const store = getApp().globalData.store
		if (store) {
			store.dispatch('user/logout')
		}
		
		// 上报错误
		this.reportError({
			type: this.ERROR_TYPES.AUTH_ERROR,
			message,
			error
		})
	}
	
	/**
	 * 业务错误处理
	 * @param {Object} error 错误对象
	 */
	static handleBusinessError(error) {
		console.error('业务错误:', error)
		
		const message = error.message || '操作失败，请稍后重试'
		
		uni.showToast({
			title: message,
			icon: 'none',
			duration: 2000
		})
		
		// 上报错误
		this.reportError({
			type: this.ERROR_TYPES.BUSINESS_ERROR,
			message,
			error
		})
	}
	
	/**
	 * 系统错误处理
	 * @param {Object} error 错误对象
	 */
	static handleSystemError(error) {
		console.error('系统错误:', error)
		
		const message = '系统异常，请稍后重试'
		
		uni.showModal({
			title: '系统提示',
			content: message,
			showCancel: false,
			confirmText: '确定'
		})
		
		// 上报错误
		this.reportError({
			type: this.ERROR_TYPES.SYSTEM_ERROR,
			message,
			error
		})
	}
	
	/**
	 * 表单验证错误处理
	 * @param {Object} error 错误对象
	 */
	static handleValidationError(error) {
		console.error('验证错误:', error)
		
		const message = error.message || '输入信息有误，请检查后重试'
		
		uni.showToast({
			title: message,
			icon: 'none',
			duration: 2000
		})
	}
	
	/**
	 * 全局错误处理
	 * @param {Object} error 错误对象
	 * @param {String} context 错误上下文
	 */
	static handleGlobalError(error, context = '') {
		console.error('全局错误:', error, '上下文:', context)
		
		// 根据错误类型分发处理
		if (error.type) {
			switch (error.type) {
				case this.ERROR_TYPES.NETWORK_ERROR:
					this.handleNetworkError(error)
					break
				case this.ERROR_TYPES.AUTH_ERROR:
					this.handleAuthError(error)
					break
				case this.ERROR_TYPES.BUSINESS_ERROR:
					this.handleBusinessError(error)
					break
				case this.ERROR_TYPES.VALIDATION_ERROR:
					this.handleValidationError(error)
					break
				default:
					this.handleSystemError(error)
			}
		} else {
			// 未分类错误，按系统错误处理
			this.handleSystemError(error)
		}
	}
	
	/**
	 * 错误上报
	 * @param {Object} errorInfo 错误信息
	 */
	static reportError(errorInfo) {
		try {
			// 获取设备信息
			const systemInfo = uni.getSystemInfoSync()
			
			const reportData = {
				...errorInfo,
				timestamp: new Date().toISOString(),
				platform: systemInfo.platform,
				version: systemInfo.version,
				model: systemInfo.model,
				pixelRatio: systemInfo.pixelRatio,
				windowWidth: systemInfo.windowWidth,
				windowHeight: systemInfo.windowHeight
			}
			
			// 这里可以发送到错误监控服务
			console.log('错误上报:', reportData)
			
			// 本地存储错误日志（开发环境）
			if (process.env.NODE_ENV === 'development') {
				const errorLogs = uni.getStorageSync('error_logs') || []
				errorLogs.push(reportData)
				
				// 只保留最近50条错误日志
				if (errorLogs.length > 50) {
					errorLogs.splice(0, errorLogs.length - 50)
				}
				
				uni.setStorageSync('error_logs', errorLogs)
			}
		} catch (e) {
			console.error('错误上报失败:', e)
		}
	}
	
	/**
	 * 获取错误日志
	 * @returns {Array} 错误日志数组
	 */
	static getErrorLogs() {
		try {
			return uni.getStorageSync('error_logs') || []
		} catch (error) {
			console.error('获取错误日志失败:', error)
			return []
		}
	}
	
	/**
	 * 清除错误日志
	 */
	static clearErrorLogs() {
		try {
			uni.removeStorageSync('error_logs')
			console.log('错误日志已清除')
		} catch (error) {
			console.error('清除错误日志失败:', error)
		}
	}
	
	/**
	 * Promise错误捕获包装器
	 * @param {Promise} promise Promise对象
	 * @param {String} context 错误上下文
	 * @returns {Promise} 包装后的Promise
	 */
	static wrapPromise(promise, context = '') {
		return promise.catch(error => {
			this.handleGlobalError(error, context)
			throw error
		})
	}
	
	/**
	 * 异步函数错误处理装饰器
	 * @param {Function} fn 异步函数
	 * @param {String} context 错误上下文
	 * @returns {Function} 包装后的函数
	 */
	static asyncErrorHandler(fn, context = '') {
		return async (...args) => {
			try {
				return await fn(...args)
			} catch (error) {
				this.handleGlobalError(error, context)
				throw error
			}
		}
	}
}

export default ErrorHandler