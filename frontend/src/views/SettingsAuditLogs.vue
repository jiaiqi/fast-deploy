<script setup lang="ts">
import { ref } from 'vue'

// Mock Data
const logs = ref([
  {
    id: 1,
    time: '2026-02-05 10:30:12',
    operator: '张三',
    type: 'deploy',
    typeText: '部署',
    module: '部署',
    content: '部署 admin-web v2.1.0-hotfix 到 生产环境 成功',
    ip: '192.168.10.50'
  },
  {
    id: 2,
    time: '2026-02-05 10:28:00',
    operator: '张三',
    type: 'create',
    typeText: '创建',
    module: '产物',
    content: '上传产物 admin-web-v2.1.0-hotfix.zip (2.3 MB)',
    ip: '192.168.10.50'
  },
  {
    id: 3,
    time: '2026-02-05 10:15:00',
    operator: '李四',
    type: 'deploy',
    typeText: '部署',
    module: '部署',
    content: '部署 mobile-h5 v1.5.0 到 测试环境 成功',
    ip: '192.168.10.51'
  },
  {
    id: 4,
    time: '2026-02-05 09:55:00',
    operator: '王五',
    type: 'create',
    typeText: '创建',
    module: '环境',
    content: '创建环境 预发布环境',
    ip: '192.168.10.52'
  },
  {
    id: 5,
    time: '2026-02-05 09:30:00',
    operator: '张三',
    type: 'update',
    typeText: '修改',
    module: '工程',
    content: '修改工程 admin-web 的绑定配置',
    ip: '192.168.10.50'
  },
  {
    id: 6,
    time: '2026-02-05 09:00:00',
    operator: '张三',
    type: 'login',
    typeText: '登录',
    module: '用户',
    content: '用户登录成功',
    ip: '192.168.10.50'
  },
  {
    id: 7,
    time: '2026-02-04 18:30:00',
    operator: '李四',
    type: 'rollback',
    typeText: '回滚',
    module: '部署',
    content: '回滚 dashboard-v2 到 v0.8.0',
    ip: '192.168.10.51'
  },
  {
    id: 8,
    time: '2026-02-04 17:45:00',
    operator: '王五',
    type: 'create',
    typeText: '创建',
    module: 'SSH 密钥',
    content: '添加 SSH 密钥 dev-local-key',
    ip: '192.168.10.52'
  },
  {
    id: 9,
    time: '2026-02-04 16:00:00',
    operator: '张三',
    type: 'delete',
    typeText: '删除',
    module: '产物',
    content: '删除产物 admin-web-v1.9.0.zip',
    ip: '192.168.10.50'
  },
  {
    id: 10,
    time: '2026-02-04 15:30:00',
    operator: '李四',
    type: 'create',
    typeText: '创建',
    module: '工程',
    content: '创建工程 dashboard-v2',
    ip: '192.168.10.51'
  }
])

const getStatusClass = (type: string) => {
  switch (type) {
    case 'deploy': return 'status-success'
    case 'create': return 'status-info'
    case 'update': return 'status-warning'
    case 'delete': return 'status-danger'
    case 'rollback': return 'status-danger'
    case 'login': return 'status-default'
    default: return 'status-default'
  }
}

// Filter Form
const filterForm = ref({
  user: '',
  action: '',
  module: '',
  dateStart: '',
  dateEnd: '',
  keyword: ''
})

const handleFilter = () => {
    alert('筛选功能待实现 (API对接)')
}

</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">审计日志</h1>
        <p class="page-description">记录系统关键操作，用于安全审计和问题追溯（日志不可删除）</p>
      </div>
      <button class="btn btn-default">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        导出日志
      </button>
    </div>

    <!-- 筛选条件 -->
    <div class="card">
      <div class="card-body">
        <div class="search-bar" style="flex-wrap: wrap;">
          <div class="search-input-wrapper">
            <span class="icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input type="text" class="form-input" placeholder="搜索操作内容..." style="padding-left: 44px;" v-model="filterForm.keyword">
          </div>
          <select class="form-select" style="width: 150px;" v-model="filterForm.user">
            <option value="">全部用户</option>
            <option value="1">张三</option>
            <option value="2">李四</option>
            <option value="3">王五</option>
          </select>
          <select class="form-select" style="width: 150px;" v-model="filterForm.action">
            <option value="">全部操作</option>
            <option value="create">创建</option>
            <option value="update">修改</option>
            <option value="delete">删除</option>
            <option value="deploy">部署</option>
            <option value="rollback">回滚</option>
            <option value="login">登录</option>
          </select>
          <select class="form-select" style="width: 150px;" v-model="filterForm.module">
            <option value="">全部模块</option>
            <option value="project">工程</option>
            <option value="environment">环境</option>
            <option value="deployment">部署</option>
            <option value="ssh-key">SSH 密钥</option>
            <option value="user">用户</option>
          </select>
          <input type="date" class="form-input" style="width: 160px;" v-model="filterForm.dateStart">
          <span style="color: var(--text-muted);">至</span>
          <input type="date" class="form-input" style="width: 160px;" v-model="filterForm.dateEnd">
          <button class="btn btn-primary" @click="handleFilter">筛选</button>
        </div>
      </div>
    </div>

    <!-- 日志列表 -->
    <div class="card">
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>时间</th>
              <th>操作人</th>
              <th>操作类型</th>
              <th>模块</th>
              <th>操作内容</th>
              <th>IP 地址</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="log in logs" :key="log.id">
              <td style="white-space: nowrap; color: var(--text-secondary);">{{ log.time }}</td>
              <td>{{ log.operator }}</td>
              <td><span :class="['status-tag', getStatusClass(log.type)]">{{ log.typeText }}</span></td>
              <td>{{ log.module }}</td>
              <td v-html="log.content.replace(/(admin-web|mobile-h5|dashboard-v2|v[0-9.]+(-hotfix)?)/g, '<strong>$1</strong>')"></td>
              <td><code>{{ log.ip }}</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="pagination">
      <span class="pagination-info">共 1,234 条</span>
      <div class="pagination-item">‹</div>
      <div class="pagination-item active">1</div>
      <div class="pagination-item">2</div>
      <div class="pagination-item">3</div>
      <div class="pagination-item">...</div>
      <div class="pagination-item">124</div>
      <div class="pagination-item">›</div>
    </div>
  </div>
</template>
