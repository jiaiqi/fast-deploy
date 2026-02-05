<script setup lang="ts">
import { ref } from 'vue'

const searchQuery = ref('')
const frameworkFilter = ref('')

// Mock data based on prototype
const projects = [
  {
    id: 1,
    name: 'admin-web',
    description: '后台管理系统',
    framework: 'Vue 2',
    bindings: ['生产', '测试', '开发'],
    artifactCount: 8,
    lastDeployment: {
      status: 'success',
      time: '2 分钟前'
    },
    createTime: '2026-01-15'
  },
  {
    id: 2,
    name: 'mobile-h5',
    description: '移动端 H5',
    framework: 'UniApp',
    bindings: ['生产', '测试'],
    artifactCount: 5,
    lastDeployment: {
      status: 'success',
      time: '15 分钟前'
    },
    createTime: '2026-01-20'
  },
  {
    id: 3,
    name: 'official-site',
    description: '官网',
    framework: 'Vue 2',
    bindings: ['预发布', '生产'],
    artifactCount: 12,
    lastDeployment: {
      status: 'deploying',
      time: '刚刚'
    },
    createTime: '2026-01-10'
  },
  {
    id: 4,
    name: 'dashboard-v2',
    description: '数据大屏 V2',
    framework: 'Vue 3',
    bindings: ['开发'],
    artifactCount: 3,
    lastDeployment: {
      status: 'failed',
      time: '1 小时前'
    },
    createTime: '2026-02-01'
  }
]
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">工程列表</h1>
        <p class="page-description">管理前端工程配置和部署设置</p>
      </div>
      <router-link to="/projects/create" class="btn btn-primary">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        创建工程
      </router-link>
    </div>

    <!-- 搜索与筛选 -->
    <div class="card">
      <div class="card-body">
        <div class="search-bar">
          <div class="search-input-wrapper">
            <span class="icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input type="text" class="form-input" v-model="searchQuery" placeholder="搜索工程名称..." style="padding-left: 44px;">
          </div>
          <select class="form-select" v-model="frameworkFilter" style="width: 160px;">
            <option value="">全部框架</option>
            <option value="vue2">Vue 2</option>
            <option value="vue3">Vue 3</option>
            <option value="react">React</option>
            <option value="uniapp">UniApp</option>
          </select>
          <button class="btn btn-default">筛选</button>
        </div>
      </div>
    </div>

    <!-- 工程表格 -->
    <div class="card">
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>工程名称</th>
              <th>框架</th>
              <th>绑定环境</th>
              <th>产物数量</th>
              <th>最近部署</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="project in projects" :key="project.id">
              <td>
                <div style="font-weight: 500;">{{ project.name }}</div>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">{{ project.description }}</div>
              </td>
              <td><span class="tag">{{ project.framework }}</span></td>
              <td>
                <div class="tag-group">
                  <span v-for="env in project.bindings" :key="env" class="tag">{{ env }}</span>
                </div>
              </td>
              <td>{{ project.artifactCount }}</td>
              <td>
                <span v-if="project.lastDeployment.status === 'success'" class="status-tag status-success">✓ 成功</span>
                <span v-else-if="project.lastDeployment.status === 'deploying'" class="status-tag status-warning">⏳ 部署中</span>
                <span v-else-if="project.lastDeployment.status === 'failed'" class="status-tag status-danger">✕ 失败</span>
                <span style="color: var(--text-muted); font-size: 12px; margin-left: 8px;">{{ project.lastDeployment.time }}</span>
              </td>
              <td style="color: var(--text-secondary);">{{ project.createTime }}</td>
              <td>
                <div class="action-btns">
                  <router-link :to="`/projects/${project.id}`" class="btn btn-ghost btn-sm">详情</router-link>
                  <router-link :to="`/projects/${project.id}/artifacts`" class="btn btn-ghost btn-sm">产物</router-link>
                  <router-link :to="`/projects/${project.id}/bindings`" class="btn btn-ghost btn-sm">绑定</router-link>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="pagination">
      <span class="pagination-info">共 4 条</span>
      <div class="pagination-item">‹</div>
      <div class="pagination-item active">1</div>
      <div class="pagination-item">›</div>
    </div>
  </div>
</template>
