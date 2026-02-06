
<template>
  <div v-if="userStore.isSessionExpired" class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div class="relative w-full max-w-md p-4">
      <div class="bg-background rounded-lg shadow-xl overflow-hidden border">
        <div class="p-6">
          <div class="flex items-center justify-center mb-6 text-destructive">
            <div class="i-lucide-alert-circle text-4xl mr-2"></div>
            <h2 class="text-xl font-semibold">登录已过期</h2>
          </div>
          <p class="text-center text-muted-foreground mb-6">为了您的账户安全，请重新登录以继续操作。</p>
          
          <LoginModal :onSuccess="handleReloginSuccess" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '../store/modules/user'
import LoginModal from './LoginModal.vue'

const userStore = useUserStore()

const handleReloginSuccess = () => {
  userStore.setSessionExpired(false)
  // Optionally refresh the current page data?
}
</script>

<style scoped>
</style>
