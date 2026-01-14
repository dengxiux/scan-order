const state = {
	categories: [],
	products: [],
	currentCategory: '',
	banners: []
}

const mutations = {
	SET_CATEGORIES(state, categories) {
		state.categories = categories
		if (categories.length > 0 && !state.currentCategory) {
			state.currentCategory = categories[0].id
		}
	},
	
	SET_PRODUCTS(state, products) {
		state.products = products
	},
	
	SET_CURRENT_CATEGORY(state, categoryId) {
		state.currentCategory = categoryId
	},
	
	SET_BANNERS(state, banners) {
		state.banners = banners
	}
}

const actions = {
	async loadCategories({ commit }) {
		try {
			// 模拟API调用
			await new Promise(resolve => setTimeout(resolve, 500))
			
			const categories = [
				{
					id: 'c001',
					name: '热菜',
					icon: '/static/category-hot.png',
					sort: 1
				},
				{
					id: 'c002',
					name: '凉菜',
					icon: '/static/category-cold.png',
					sort: 2
				},
				{
					id: 'c003',
					name: '汤品',
					icon: '/static/category-soup.png',
					sort: 3
				},
				{
					id: 'c004',
					name: '主食',
					icon: '/static/category-staple.png',
					sort: 4
				},
				{
					id: 'c005',
					name: '饮品',
					icon: '/static/category-drink.png',
					sort: 5
				}
			]
			
			commit('SET_CATEGORIES', categories)
			return categories
		} catch (error) {
			console.error('加载分类失败:', error)
			throw error
		}
	},
	
	async loadProducts({ commit }) {
		try {
			// 模拟API调用
			await new Promise(resolve => setTimeout(resolve, 500))
			
			const products = [
				{
					id: 'p001',
					name: '宫保鸡丁',
					price: 2800,
					originalPrice: 3200,
					image: '/static/product1.jpg',
					images: ['/static/product1.jpg', '/static/product1-2.jpeg'],
					description: '经典川菜，鸡肉嫩滑，花生香脆',
					categoryId: 'c001'
				},
				{
					id: 'p002',
					name: '麻婆豆腐',
					price: 2200,
					image: '/static/product2.jpeg',
					images: ['/static/product2.jpeg'],
					description: '麻辣鲜香，豆腐嫩滑',
					categoryId: 'c001'
				},
				{
					id: 'p003',
					name: '凉拌黄瓜',
					price: 1200,
					image: '/static/product3.jpeg',
					images: ['/static/product3.jpeg'],
					description: '清爽开胃，脆嫩可口',
					categoryId: 'c002'
				},
				{
					id: 'p004',
					name: '紫菜蛋花汤',
					price: 1800,
					image: '/static/product4.jpeg',
					images: ['/static/product4.jpeg'],
					description: '营养丰富，清淡鲜美',
					categoryId: 'c003'
				},
				{
					id: 'p005',
					name: '白米饭',
					price: 300,
					image: '/static/product5.png',
					images: ['/static/product5.png'],
					description: '优质大米，香甜可口',
					categoryId: 'c004'
				},
				{
					id: 'p006',
					name: '柠檬蜂蜜茶',
					price: 1500,
					image: '/static/product6.jpeg',
					images: ['/static/product6.jpeg'],
					description: '清香甘甜，生津止渴',
					categoryId: 'c005'
				}
			]
			
			commit('SET_PRODUCTS', products)
			return products
		} catch (error) {
			console.error('加载商品失败:', error)
			throw error
		}
	},
	
	async loadBanners({ commit }) {
		try {
			// 模拟API调用
			await new Promise(resolve => setTimeout(resolve, 300))
			
			const banners = [
				{
					id: 'b001',
					image: '/static/banner1.jpg',
					title: '今日特价',
					link: '/pages/category/category?categoryId=c001'
				},
				{
					id: 'b002',
					image: '/static/banner2.jpg',
					title: '新品上市',
					link: '/pages/product-detail/product-detail?id=p001'
				},
				{
					id: 'b003',
					image: '/static/banner3.jpg',
					title: '会员专享',
					link: '/pages/profile/profile'
				}
			]
			
			commit('SET_BANNERS', banners)
			return banners
		} catch (error) {
			console.error('加载轮播图失败:', error)
			throw error
		}
	}
}

const getters = {
	currentCategoryProducts: state => {
		return state.products.filter(product => 
			product.categoryId === state.currentCategory
		)
	},
	
	getProductById: state => id => {
		return state.products.find(product => product.id === id)
	}
}

export default {
	namespaced: true,
	state,
	mutations,
	actions,
	getters
}