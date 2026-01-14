import App from './App'
import store from './store'
import DataSync from './utils/DataSync'
import ErrorHandler from './utils/ErrorHandler'

// #ifndef VUE3
import Vue from 'vue'
Vue.config.productionTip = false
Vue.prototype.$store = store
Vue.prototype.$adpid = "1111111111"
Vue.prototype.$backgroundAudioData = {
	playing: false,
	playTime: 0,
	formatedPlayTime: '00:00:00'
}

// 全局错误处理
Vue.config.errorHandler = (error, vm, info) => {
	ErrorHandler.handleGlobalError(error, `Vue Error: ${info}`)
}

App.mpType = 'app'
const app = new Vue({
	store,
	...App,
	async onLaunch() {
		// 应用启动时恢复数据
		await DataSync.restoreAppState(store)
		// 启动数据变化监听
		DataSync.watchStoreChanges(store)
		// 数据完整性检查
		DataSync.validateData()
		// 清理过期数据
		DataSync.cleanExpiredData()
	}
})

// 将store挂载到全局
getApp.globalData = { store }

app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
import * as Pinia from 'pinia';
import Vuex from "vuex";
export function createApp() {
	const app = createSSRApp(App)
	app.use(store)
	app.use(Pinia.createPinia());
	app.config.globalProperties.$adpid = "1111111111"
	app.config.globalProperties.$backgroundAudioData = {
		playing: false,
		playTime: 0,
		formatedPlayTime: '00:00:00'
	}
	return {
		app,
		Vuex, // 如果 nvue 使用 vuex 的各种map工具方法时，必须 return Vuex
		Pinia // 此处必须将 Pinia 返回
	}
}
// #endif
