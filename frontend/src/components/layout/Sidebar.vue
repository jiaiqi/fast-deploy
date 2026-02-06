<script setup lang="ts">
import { useRoute } from 'vue-router'
import { 
  LayoutDashboard, 
  FolderKanban, 
  Server, 
  History, 
  Settings, 
  FileText 
} from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const route = useRoute()
</script>

<template>
  <aside class="w-[260px] h-screen fixed left-0 top-0 border-r bg-card/50 backdrop-blur-xl z-40 flex flex-col">
    <div class="h-[70px] flex items-center px-6 border-b">
      <h1 class="flex items-center gap-3">
        <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
             <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
             <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
             <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
          </svg>
        </span>
        <span class="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Fast Deploy</span>
      </h1>
    </div>

    <nav class="flex-1 overflow-y-auto py-5 px-3 space-y-1">
      <router-link 
        to="/dashboard" 
        :class="cn(
          'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-1',
          route.path.startsWith('/dashboard') 
            ? 'bg-primary/10 text-primary border-r-2 border-primary rounded-r-none' 
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )"
      >
        <LayoutDashboard class="w-5 h-5" />
        控制台
      </router-link>

      <div class="px-4 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">工程管理</div>
      <router-link 
        to="/projects" 
        :class="cn(
          'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-1',
          route.path.startsWith('/projects') 
            ? 'bg-primary/10 text-primary border-r-2 border-primary rounded-r-none' 
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )"
      >
        <FolderKanban class="w-5 h-5" />
        工程列表
      </router-link>

      <div class="px-4 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">环境管理</div>
      <router-link 
        to="/environments" 
        :class="cn(
          'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-1',
          route.path.startsWith('/environments') 
             ? 'bg-primary/10 text-primary border-r-2 border-primary rounded-r-none' 
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )"
      >
        <Server class="w-5 h-5" />
        环境列表
      </router-link>

      <div class="px-4 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">部署中心</div>
      <router-link 
        to="/deployments" 
        :class="cn(
          'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-1',
          route.path.startsWith('/deployments') 
             ? 'bg-primary/10 text-primary border-r-2 border-primary rounded-r-none' 
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )"
      >
        <History class="w-5 h-5" />
        部署历史
      </router-link>
      
      <div class="px-4 py-2 mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">系统设置</div>
      <router-link 
        to="/settings/ssh-keys" 
        :class="cn(
          'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-1',
          route.path.startsWith('/settings/ssh-keys') 
             ? 'bg-primary/10 text-primary border-r-2 border-primary rounded-r-none' 
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )"
      >
        <Settings class="w-5 h-5" />
        SSH 密钥
      </router-link>
      <router-link 
        to="/settings/audit-logs" 
        :class="cn(
          'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-1',
          route.path.startsWith('/settings/audit-logs') 
             ? 'bg-primary/10 text-primary border-r-2 border-primary rounded-r-none' 
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )"
      >
        <FileText class="w-5 h-5" />
        审计日志
      </router-link>
    </nav>
  </aside>
</template>
