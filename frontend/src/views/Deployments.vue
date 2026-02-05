<script setup lang="ts">
import { ref } from 'vue'

const filters = ref({
  project: '',
  environment: '',
  status: '',
  startDate: '',
  endDate: ''
})

const deployments = ref([
  {
    id: 'deploy-1024',
    projectName: 'admin-web',
    projectId: 1,
    version: 'v2.1.0-hotfix',
    envName: '生产环境',
    status: 'success',
    operator: '张三',
    duration: '45s',
    time: '2 分钟前'
  },
  {
    id: 'deploy-1023',
    projectName: 'mobile-h5',
    projectId: 2,
    version: 'v1.5.0',
    envName: '测试环境',
    status: 'success',
    operator: '李四',
    duration: '32s',
    time: '15 分钟前'
  },
  {
    id: 'deploy-1022',
    projectName: 'official-site',
    projectId: 3,
    version: 'v3.0.0',
    envName: '预发布环境',
    status: 'running',
    operator: '王五',
    duration: '--',
    time: '刚刚'
  },
  {
    id: 'deploy-1021',
    projectName: 'dashboard-v2',
    projectId: 4,
    version: 'v0.9.1',
    envName: '开发环境',
    status: 'failed',
    operator: '张三',
    duration: '15s',
    time: '1 小时前'
  },
  {
    id: 'deploy-1020',
    projectName: 'admin-web',
    projectId: 1,
    version: 'v2.0.9',
    envName: '生产环境',
    status: 'success',
    operator: '张三',
    duration: '52s',
    time: '昨天 18:30'
  }
])
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">部署历史</h1>
        <p class="page-description">查看所有部署记录，支持多维度筛选和回滚操作</p>
      </div>
    </div>

    <!-- 筛选条件 -->
    <div class="card">
      <div class="card-body">
        <div class="search-bar" style="flex-wrap: wrap;">
          <select class="form-select" v-model="filters.project" style="width: 180px;">
            <option value="">全部工程</option>
            <option value="1">admin-web</option>
            <option value="2">mobile-h5</option>
            <option value="3">official-site</option>
          </select>
          <select class="form-select" v-model="filters.environment" style="width: 160px;">
            <option value="">全部环境</option>
            <option value="1">生产环境</option>
            <option value="2">测试环境</option>
            <option value="3">预发布环境</option>
          </select>
          <select class="form-select" v-model="filters.status" style="width: 140px;">
            <option value="">全部状态</option>
            <option value="success">成功</option>
            <option value="failed">失败</option>
            <option value="running">进行中</option>
          </select>
          <input type="date" class="form-input" v-model="filters.startDate" style="width: 160px;">
          <span style="color: var(--text-muted);">至</span>
          <input type="date" class="form-input" v-model="filters.endDate" style="width: 160px;">
          <button class="btn btn-primary">筛选</button>
          <button class="btn btn-default">重置</button>
        </div>
      </div>
    </div>

    <!-- 部署记录表格 -->
    <div class="card">
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>部署 ID</th>
              <th>工程</th>
              <th>版本</th>
              <th>环境</th>
              <th>状态</th>
              <th>操作人</th>
              <th>耗时</th>
              <th>时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="deploy in deployments" :key="deploy.id">
              <td><code>{{ deploy.id }}</code></td>
              <td>
                <router-link :to="`/projects/${deploy.projectId}`" style="color: var(--primary-400); text-decoration: none;">
                  {{ deploy.projectName }}
                </router-link>
              </td>
              <td><span class="tag">{{ deploy.version }}</span></td>
              <td>{{ deploy.envName }}</td>
              <td>
                <span v-if="deploy.status === 'success'" class="status-tag status-success">✓ 成功</span>
                <span v-else-if="deploy.status === 'running'" class="status-tag status-warning">⏳ 部署中</span>
                <span v-else-if="deploy.status === 'failed'" class="status-tag status-danger">✕ 失败</span>
              </td>
              <td>{{ deploy.operator }}</td>
              <td style="color: var(--text-secondary);">{{ deploy.duration }}</td>
              <td style="color: var(--text-secondary);">{{ deploy.time }}</td>
              <td>
                <div class="action-btns">
                  <router-link :to="`/deployments/${deploy.id}`" class="btn btn-ghost btn-sm">详情</router-link>
                  <button v-if="deploy.status === 'failed'" class="btn btn-ghost btn-sm" style="color: var(--primary-400);">重试</button>
                  <button v-else-if="deploy.status === 'success'" class="btn btn-ghost btn-sm" style="color: var(--warning);">回滚</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="pagination">
      <span class="pagination-info">共 156 条</span>
      <div class="pagination-item">‹</div>
      <div class="pagination-item active">1</div>
      <div class="pagination-item">2</div>
      <div class="pagination-item">3</div>
      <div class="pagination-item">...</div>
      <div class="pagination-item">16</div>
      <div class="pagination-item">›</div>
    </div>
  </div>
</template>
