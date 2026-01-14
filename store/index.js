// #ifndef VUE3
import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
import cart from './modules/cart'
import product from './modules/product'

Vue.use(Vuex)

const store = new Vuex.Store({
	modules: {
		user,
		cart,
		product
	}
})

export default store
// #endif

// #ifdef VUE3
import { createStore } from 'vuex'
import user from './modules/user'
import cart from './modules/cart'
import product from './modules/product'

const store = createStore({
	modules: {
		user,
		cart,
		product
	}
})

export default store
// #endif