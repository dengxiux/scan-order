import StorageManager from '@/utils/StorageManager'

// 生成规格的唯一标识
function generateSpecKey(productId, specs = {}) {
	const sortedSpecs = Object.keys(specs)
		.sort()
		.map(key => `${key}:${specs[key]}`)
		.join('|')
	
	return `${productId}|${sortedSpecs}`
}

const state = {
	items: [],
	totalPrice: 0,
	totalQuantity: 0
}

const mutations = {
	ADD_TO_CART(state, product) {
		// 生成唯一的规格键
		const specKey = product.specKey || generateSpecKey(product.id, product.spec)
		
		// 查找是否已存在相同产品+规格的商品
		const existingItem = state.items.find(item => item.specKey === specKey)
		
		if (existingItem) {
			// 如果存在，累加数量
			existingItem.quantity += product.quantity || 1
		} else {
			// 如果不存在，添加新项
			state.items.push({
				productId: product.id,
				name: product.name,
				price: product.price,
				image: product.image || (product.images && product.images[0]),
				quantity: product.quantity || 1,
				spec: product.spec || {},
				specKey: specKey,
				addTime: new Date()
			})
		}
		
		// 重新计算总价和总数量
		state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
		state.totalPrice = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
	},
	
	UPDATE_QUANTITY(state, { specKey, quantity }) {
		const item = state.items.find(item => item.specKey === specKey)
		if (item) {
			item.quantity = quantity
			// 重新计算总价和总数量
			state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
			state.totalPrice = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
		}
	},
	
	REMOVE_FROM_CART(state, specKey) {
		console.log(specKey,'删除之后--',state.items);
		
		state.items = state.items.filter(item => item.specKey !== specKey)
		console.log('删除过滤之后---',state.items);	
		
		// 重新计算总价和总数量
		state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
		state.totalPrice = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
	},
	
	CLEAR_CART(state) {
		state.items = []
		state.totalPrice = 0
		state.totalQuantity = 0
	},
	
	RESTORE_CART(state, items) {
		state.items = items
		// 重新计算总价和总数量
		state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
		state.totalPrice = state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
	}
}

const actions = {
	addProduct({ commit, state }, product) {
		console.log('加入购物车---',product);

		
		commit('ADD_TO_CART', product)
		StorageManager.saveCartItems(state.itesms)
	},
	
	updateQuantity({ commit, state }, { specKey, quantity }) {
		if (quantity <= 0) {
			commit('REMOVE_FROM_CART', specKey)
		} else {
			commit('UPDATE_QUANTITY', { specKey, quantity })
		}
		StorageManager.saveCartItems(state.items)
	},
	
	removeProduct({ commit, state }, specKey) {
		commit('REMOVE_FROM_CART', specKey)
		StorageManager.saveCartItems(state.items)
	},
	
	clearCart({ commit }) {
		commit('CLEAR_CART')
		StorageManager.saveCartItems([])
	},
	
	loadCartFromStorage({ commit }) {
		const items = StorageManager.getCartItems()
		if (items.length > 0) {
			commit('RESTORE_CART', items)
		}
	}
}

const getters = {
	cartItemCount: state => state.totalQuantity,
	cartTotal: state => state.totalPrice,
	cartItems: state => state.items
}

export default {
	namespaced: true,
	state,
	mutations,
	actions,
	getters
}