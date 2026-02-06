
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>('')
  const userInfo = ref<any>(null)
  const isSessionExpired = ref(false)

  const setToken = (newToken: string) => {
    token.value = newToken
    isSessionExpired.value = false
  }

  const setUserInfo = (info: any) => {
    userInfo.value = info
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    isSessionExpired.value = false
  }

  const setSessionExpired = (expired: boolean) => {
    isSessionExpired.value = expired
  }

  return { 
    token, 
    userInfo, 
    isSessionExpired, 
    setToken, 
    setUserInfo, 
    logout,
    setSessionExpired
  }
}, {
  persist: true
})
