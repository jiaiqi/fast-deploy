<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const username = ref('')
const password = ref('')

const handleLogin = () => {
  // TODO: Implement actual login logic
  console.log('Logging in with', username.value, password.value)
  router.push('/dashboard')
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-logo">
        <div class="logo-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
          </svg>
        </div>
        <h1>Fast Deploy</h1>
        <p>前端工程与多环境部署管理平台</p>
      </div>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">用户名 <span class="required">*</span></label>
          <input type="text" class="form-input" v-model="username" placeholder="请输入用户名" required>
        </div>
        
        <div class="form-group">
          <label class="form-label">密码 <span class="required">*</span></label>
          <input type="password" class="form-input" v-model="password" placeholder="请输入密码" required>
        </div>
        
        <div class="form-group" style="display: flex; justify-content: space-between; align-items: center;">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; color: var(--text-secondary);">
            <input type="checkbox" style="accent-color: var(--primary-500);"> 记住登录状态
          </label>
          <a href="#" style="color: var(--primary-400); text-decoration: none; font-size: 13px;">忘记密码?</a>
        </div>
        
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 8px;">
          登 录
        </button>
      </form>
      
      <div style="text-align: center; margin-top: 32px; color: var(--text-muted); font-size: 13px;">
        <p>还没有账号？<a href="#" style="color: var(--primary-400); text-decoration: none;">联系管理员</a></p>
      </div>
    </div>
  </div>
</template>
