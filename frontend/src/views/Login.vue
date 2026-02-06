<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/modules/user'
import request from '../utils/request'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardTitle } from '@/components/ui/card'

const router = useRouter()
const userStore = useUserStore()
const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  if (!username.value || !password.value) {
    errorMsg.value = '请输入用户名和密码'
    return
  }

  loading.value = true
  errorMsg.value = ''

  try {
    const res: any = await request.post('/auth/login', {
      username: username.value,
      password: password.value
    })

    const token = res.access_token
    if (token) {
      userStore.setToken(token)
      try {
        const userProfile = await request.get('/auth/profile')
        userStore.setUserInfo(userProfile)
      } catch (e) {
        console.error('Failed to get user profile', e)
      }
      router.push('/')
    } else {
      errorMsg.value = '登录失败，未获取到 Token'
    }
  } catch (err: any) {
    console.error(err)
    if (err.response && err.response.status === 401) {
      errorMsg.value = '用户名或密码错误'
    } else {
      errorMsg.value = '登录服务不可用'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-muted/40 p-4">
    <Card class="w-full max-w-md shadow-lg border-2 border-border/50">
      <div class="flex flex-col items-center pt-10 pb-2">
        <div class="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground mb-4 shadow-lg shadow-primary/30">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
          </svg>
        </div>
        <CardTitle class="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Fast Deploy</CardTitle>
        <p class="text-sm text-muted-foreground">前端工程与多环境部署管理平台</p>
      </div>
      
      <CardContent class="p-8">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div class="space-y-2">
            <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">用户名</label>
            <Input v-model="username" placeholder="请输入用户名" required />
          </div>
          
          <div class="space-y-2">
            <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">密码</label>
            <Input type="password" v-model="password" placeholder="请输入密码" required />
          </div>
          
          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
              <input type="checkbox" class="accent-primary rounded border-gray-300 text-primary w-4 h-4 focus:ring-primary"> 
              记住登录状态
            </label>
            <a href="#" class="text-sm text-primary hover:underline">忘记密码?</a>
          </div>

          <div v-if="errorMsg" class="p-3 rounded-md bg-destructive/10 text-destructive text-sm font-medium flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {{ errorMsg }}
          </div>
          
          <Button type="submit" class="w-full text-base py-6 shadow-lg shadow-primary/20" :disabled="loading">
            {{ loading ? '登录中...' : '登 录' }}
          </Button>

          <div class="text-center text-xs text-muted-foreground mt-6">
            <p>还没有账号？<a href="#" class="text-primary hover:underline">联系管理员</a></p>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
