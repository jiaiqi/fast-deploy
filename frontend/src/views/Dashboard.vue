
<script setup lang="ts">
import { 
  Rocket, 
  Server, 
  CalendarDays, 
  Activity, 
  Plus, 
  Upload, 
  ArrowRight,
  Monitor
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
</script>

<template>
  <div class="space-y-8">
    <div class="flex justify-between items-start">
      <div>
        <h1 class="text-3xl font-bold tracking-tight text-foreground">欢迎回来，张三 👋</h1>
        <p class="text-muted-foreground mt-2">这是您的部署管理控制台，快速查看项目状态和最近活动</p>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card class="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary bg-card/50 backdrop-blur-sm hover:-translate-y-1">
        <CardContent class="p-6 flex items-center gap-4">
          <div class="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
            <Rocket class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-3xl font-bold tracking-tight">12</h3>
            <p class="text-sm font-medium text-muted-foreground">工程总数</p>
          </div>
        </CardContent>
      </Card>

      <Card class="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-emerald-500 bg-card/50 backdrop-blur-sm hover:-translate-y-1">
        <CardContent class="p-6 flex items-center gap-4">
          <div class="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform duration-300">
            <Server class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-3xl font-bold tracking-tight">5</h3>
            <p class="text-sm font-medium text-muted-foreground">部署环境</p>
          </div>
        </CardContent>
      </Card>

      <Card class="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-amber-500 bg-card/50 backdrop-blur-sm hover:-translate-y-1">
        <CardContent class="p-6 flex items-center gap-4">
          <div class="p-3 rounded-xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform duration-300">
            <CalendarDays class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-3xl font-bold tracking-tight">156</h3>
            <p class="text-sm font-medium text-muted-foreground">本月部署</p>
          </div>
        </CardContent>
      </Card>

      <Card class="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 bg-card/50 backdrop-blur-sm hover:-translate-y-1">
        <CardContent class="p-6 flex items-center gap-4">
          <div class="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform duration-300">
            <Activity class="w-8 h-8" />
          </div>
          <div>
            <h3 class="text-3xl font-bold tracking-tight">98.7%</h3>
            <p class="text-sm font-medium text-muted-foreground">部署成功率</p>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- 快捷操作 -->
    <Card>
      <CardHeader>
        <CardTitle>快捷操作</CardTitle>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-4">
        <router-link to="/projects/create">
          <Button size="lg" class="gap-2 shadow-lg shadow-primary/20">
            <Plus class="w-4 h-4" /> 创建工程
          </Button>
        </router-link>
        <router-link to="/projects">
          <Button variant="secondary" size="lg" class="gap-2">
            <Upload class="w-4 h-4" /> 上传产物部署
          </Button>
        </router-link>
        <router-link to="/environments">
          <Button variant="outline" size="lg" class="gap-2">
            <Monitor class="w-4 h-4" /> 管理环境
          </Button>
        </router-link>
      </CardContent>
    </Card>

    <!-- 最近部署 -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card class="md:col-span-2">
        <CardHeader class="flex flex-row items-center justify-between">
          <CardTitle>最近部署</CardTitle>
          <router-link to="/deployments">
            <Button variant="ghost" class="text-primary gap-1">
              查看全部 <ArrowRight class="w-4 h-4" />
            </Button>
          </router-link>
        </CardHeader>
        <CardContent class="p-0">
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
              <thead class="text-xs uppercase bg-muted/50 text-muted-foreground">
                <tr>
                  <th class="px-6 py-4 rounded-tl-lg">工程名称</th>
                  <th class="px-6 py-4">目标环境</th>
                  <th class="px-6 py-4">触发方式</th>
                  <th class="px-6 py-4">状态</th>
                  <th class="px-6 py-4">操作人</th>
                  <th class="px-6 py-4 rounded-tr-lg">时间</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border">
                <tr class="hover:bg-muted/50 transition-colors">
                  <td class="px-6 py-4 font-medium text-primary">
                    <router-link to="/projects/1">admin-web</router-link>
                  </td>
                  <td class="px-6 py-4">生产环境</td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">手动上传</span></td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-xs font-medium flex w-fit items-center gap-1">✓ 成功</span></td>
                  <td class="px-6 py-4">张三</td>
                  <td class="px-6 py-4 text-muted-foreground">2 分钟前</td>
                </tr>
                <tr class="hover:bg-muted/50 transition-colors">
                  <td class="px-6 py-4 font-medium text-primary">
                    <a href="#">mobile-h5</a>
                  </td>
                  <td class="px-6 py-4">测试环境</td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">手动上传</span></td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-xs font-medium flex w-fit items-center gap-1">✓ 成功</span></td>
                  <td class="px-6 py-4">李四</td>
                  <td class="px-6 py-4 text-muted-foreground">15 分钟前</td>
                </tr>
                <tr class="hover:bg-muted/50 transition-colors">
                  <td class="px-6 py-4 font-medium text-primary">
                    <a href="#">official-site</a>
                  </td>
                  <td class="px-6 py-4">预发布环境</td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">手动上传</span></td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-medium flex w-fit items-center gap-1">⏳ 部署中</span></td>
                  <td class="px-6 py-4">王五</td>
                  <td class="px-6 py-4 text-muted-foreground">刚刚</td>
                </tr>
                <tr class="hover:bg-muted/50 transition-colors">
                  <td class="px-6 py-4 font-medium text-primary">
                    <a href="#">dashboard-v2</a>
                  </td>
                  <td class="px-6 py-4">开发环境</td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">手动上传</span></td>
                  <td class="px-6 py-4"><span class="px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 text-xs font-medium flex w-fit items-center gap-1">✕ 失败</span></td>
                  <td class="px-6 py-4">张三</td>
                  <td class="px-6 py-4 text-muted-foreground">1 小时前</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
