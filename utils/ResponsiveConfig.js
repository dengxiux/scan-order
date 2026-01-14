/**
 * 响应式配置工具
 * 处理不同屏幕尺寸的适配和动态尺寸计算
 */
class ResponsiveConfig {
	constructor() {
		this.systemInfo = null
		this.init()
	}
	
	/**
	 * 初始化系统信息
	 */
	init() {
		try {
			this.systemInfo = uni.getSystemInfoSync()
		} catch (error) {
			console.error('获取系统信息失败:', error)
			// 设置默认值
			this.systemInfo = {
				screenWidth: 375,
				screenHeight: 667,
				pixelRatio: 2,
				platform: 'unknown'
			}
		}
	}
	
	/**
	 * 屏幕断点定义
	 */
	static breakpoints = {
		xs: 320,    // 小屏手机
		sm: 375,    // iPhone SE
		md: 414,    // iPhone 6/7/8 Plus
		lg: 768,    // iPad
		xl: 1024    // iPad Pro
	}
	
	/**
	 * 获取当前屏幕类型
	 * @returns {String} 屏幕类型
	 */
	getScreenType() {
		const width = this.systemInfo.screenWidth
		
		if (width <= ResponsiveConfig.breakpoints.xs) {
			return 'xs'
		} else if (width <= ResponsiveConfig.breakpoints.sm) {
			return 'sm'
		} else if (width <= ResponsiveConfig.breakpoints.md) {
			return 'md'
		} else if (width <= ResponsiveConfig.breakpoints.lg) {
			return 'lg'
		} else {
			return 'xl'
		}
	}
	
	/**
	 * 动态计算尺寸
	 * @param {Number} baseSize 基础尺寸
	 * @param {Object} options 配置选项
	 * @returns {Number} 计算后的尺寸
	 */
	getDynamicSize(baseSize, options = {}) {
		const {
			minSize = baseSize * 0.8,
			maxSize = baseSize * 1.2,
			scaleRatio = 1
		} = options
		
		const screenType = this.getScreenType()
		let calculatedSize = baseSize
		
		switch (screenType) {
			case 'xs':
				calculatedSize = baseSize * 0.85
				break
			case 'sm':
				calculatedSize = baseSize * 0.9
				break
			case 'md':
				calculatedSize = baseSize
				break
			case 'lg':
				calculatedSize = baseSize * 1.1
				break
			case 'xl':
				calculatedSize = baseSize * 1.2
				break
		}
		
		// 应用自定义缩放比例
		calculatedSize *= scaleRatio
		
		// 限制在最小和最大值之间
		return Math.max(minSize, Math.min(maxSize, calculatedSize))
	}
	
	/**
	 * 获取响应式字体大小
	 * @param {Number} baseFontSize 基础字体大小（rpx）
	 * @returns {Number} 响应式字体大小
	 */
	getResponsiveFontSize(baseFontSize) {
		return this.getDynamicSize(baseFontSize, {
			minSize: baseFontSize * 0.9,
			maxSize: baseFontSize * 1.1
		})
	}
	
	/**
	 * 获取响应式间距
	 * @param {Number} baseSpacing 基础间距（rpx）
	 * @returns {Number} 响应式间距
	 */
	getResponsiveSpacing(baseSpacing) {
		return this.getDynamicSize(baseSpacing, {
			minSize: baseSpacing * 0.8,
			maxSize: baseSpacing * 1.3
		})
	}
	
	/**
	 * 获取网格列数
	 * @param {Object} options 配置选项
	 * @returns {Number} 列数
	 */
	getGridColumns(options = {}) {
		const {
			xs = 1,
			sm = 2,
			md = 2,
			lg = 3,
			xl = 4
		} = options
		
		const screenType = this.getScreenType()
		
		const columnMap = { xs, sm, md, lg, xl }
		return columnMap[screenType] || 2
	}
	
	/**
	 * 获取商品卡片宽度
	 * @returns {String} CSS宽度值
	 */
	getProductCardWidth() {
		const columns = this.getGridColumns({
			xs: 1,
			sm: 2,
			md: 2,
			lg: 3,
			xl: 4
		})
		
		const gap = 20 // rpx
		const totalGap = (columns - 1) * gap
		const width = `calc(${100 / columns}% - ${totalGap / columns}rpx)`
		
		return width
	}
	
	/**
	 * 判断是否为小屏设备
	 * @returns {Boolean}
	 */
	isSmallScreen() {
		return ['xs', 'sm'].includes(this.getScreenType())
	}
	
	/**
	 * 判断是否为大屏设备
	 * @returns {Boolean}
	 */
	isLargeScreen() {
		return ['lg', 'xl'].includes(this.getScreenType())
	}
	
	/**
	 * 获取安全区域信息
	 * @returns {Object} 安全区域信息
	 */
	getSafeArea() {
		const safeArea = this.systemInfo.safeArea || {}
		const safeAreaInsets = this.systemInfo.safeAreaInsets || {}
		
		return {
			top: safeArea.top || 0,
			bottom: safeArea.bottom || this.systemInfo.screenHeight,
			left: safeArea.left || 0,
			right: safeArea.right || this.systemInfo.screenWidth,
			topInset: safeAreaInsets.top || 0,
			bottomInset: safeAreaInsets.bottom || 0,
			leftInset: safeAreaInsets.left || 0,
			rightInset: safeAreaInsets.right || 0
		}
	}
	
	/**
	 * 获取状态栏高度
	 * @returns {Number} 状态栏高度（px）
	 */
	getStatusBarHeight() {
		return this.systemInfo.statusBarHeight || 0
	}
	
	/**
	 * 获取导航栏高度
	 * @returns {Number} 导航栏高度（px）
	 */
	getNavigationBarHeight() {
		// 不同平台的导航栏高度可能不同
		const platform = this.systemInfo.platform
		
		if (platform === 'ios') {
			return 44
		} else if (platform === 'android') {
			return 48
		} else {
			return 44 // 默认值
		}
	}
	
	/**
	 * 获取tabBar高度
	 * @returns {Number} tabBar高度（px）
	 */
	getTabBarHeight() {
		// tabBar高度通常是固定的
		return 50
	}
	
	/**
	 * 获取可用内容高度
	 * @returns {Number} 可用高度（px）
	 */
	getAvailableHeight() {
		const statusBarHeight = this.getStatusBarHeight()
		const navigationBarHeight = this.getNavigationBarHeight()
		const tabBarHeight = this.getTabBarHeight()
		const safeArea = this.getSafeArea()
		
		return this.systemInfo.screenHeight - statusBarHeight - navigationBarHeight - tabBarHeight - safeArea.bottomInset
	}
	
	/**
	 * rpx转px
	 * @param {Number} rpx rpx值
	 * @returns {Number} px值
	 */
	rpxToPx(rpx) {
		return rpx * this.systemInfo.screenWidth / 750
	}
	
	/**
	 * px转rpx
	 * @param {Number} px px值
	 * @returns {Number} rpx值
	 */
	pxToRpx(px) {
		return px * 750 / this.systemInfo.screenWidth
	}
	
	/**
	 * 获取系统信息
	 * @returns {Object} 系统信息
	 */
	getSystemInfo() {
		return this.systemInfo
	}
	
	/**
	 * 更新系统信息
	 */
	updateSystemInfo() {
		this.init()
	}
}

// 创建单例实例
const responsiveConfig = new ResponsiveConfig()

export default responsiveConfig