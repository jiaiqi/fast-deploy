
<template>
  <Card class="w-full max-w-sm shadow-xl">
    <CardHeader>
      <CardTitle class="text-xl">系统登录</CardTitle>
      <p class="text-sm text-muted-foreground">请输入您的账号密码进行验证</p>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div class="space-y-2">
          <label class="text-sm font-medium">用户名</label>
          <Input 
            v-model="username" 
            type="text" 
            placeholder="admin"
            required
          />
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium">密码</label>
          <Input 
            v-model="password" 
            type="password" 
            placeholder="admin123"
            required
          />
        </div>
        <div v-if="errorMsg" class="text-destructive text-sm font-medium">{{ errorMsg }}</div>
        <Button 
          type="submit" 
          class="w-full"
          :disabled="loading"
        >
          {{ loading ? '登录中...' : '登录' }}
        </Button>
      </form>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../store/modules/user'
import { useRouter } from 'vue-router'
import request from '../utils/request'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const props = defineProps<{
  onSuccess?: () => void
}>()

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')
const userStore = useUserStore()
const router = useRouter()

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
        console.error('Failed to user profile', e)
      }

      if (props.onSuccess) {
        props.onSuccess()
      } else {
        router.push('/')
      }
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
