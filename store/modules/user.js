import StorageManager from '@/utils/StorageManager'

const state = {
	isLoggedIn: false,
	userInfo: {
		avatarUrl: '',
		nickName: '',
		openId: ''
	},
	authStatus: 'pending' // 'pending' | 'authorized' | 'denied' | 'guest'
}

const mutations = {
	SET_USER_INFO(state, userInfo) {
		state.userInfo = userInfo
		state.isLoggedIn = true
		state.authStatus = 'authorized'
	},
	SET_AUTH_STATUS(state, status) {
		state.authStatus = status
		if (status === 'denied' || status === 'guest') {
			state.isLoggedIn = false
		}
	},
	LOGOUT(state) {
		state.isLoggedIn = false
		state.userInfo = {
			avatarUrl: '',
			nickName: '',
			openId: ''
		}
		state.authStatus = 'pending'
	}
}

const actions = {
	async wxLogin({ commit }) {
		try {
			const loginRes = await uni.login({
				provider: 'weixin'
			})
			
			if (loginRes.errMsg === 'login:ok') {
				const userRes = await uni.getUserProfile({
					desc: '用于完善用户资料'
				})
				
				if (userRes.errMsg === 'getUserProfile:ok') {
					const userInfo = {
						...userRes.userInfo,
						openId: loginRes.code // 实际项目中需要通过后端获取openId
					}
					
					commit('SET_USER_INFO', userInfo)
					StorageManager.saveUserInfo(userInfo)
					return userInfo
				}
			}
			throw new Error('登录失败')
		} catch (error) {
			commit('SET_AUTH_STATUS', 'denied')
			throw error
		}
	},
	
	setUserInfo({ commit }, userInfo) {
		commit('SET_USER_INFO', userInfo)
		StorageManager.saveUserInfo(userInfo)
	},
	
	logout({ commit }) {
		commit('LOGOUT')
		StorageManager.clearUserInfo()
	},
	
	restoreUserState({ commit }) {
		const userInfo = StorageManager.getUserInfo()
		if (userInfo && userInfo.openId) {
			commit('SET_USER_INFO', userInfo)
		}
	}
}

const getters = {
	isLoggedIn: state => state.isLoggedIn,
	userInfo: state => state.userInfo,
	authStatus: state => state.authStatus
}

export default {
	namespaced: true,
	state,
	mutations,
	actions,
	getters
}