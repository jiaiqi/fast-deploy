<script setup lang="ts">
import { ref } from 'vue'
// import { useRoute } from 'vue-router'
import Modal from '../components/common/Modal.vue'

// const route = useRoute()
// const envId = route.params.id

const environment = ref({
  id: 1,
  name: '生产环境',
  type: 'production',
  description: '线上正式环境，部署前需审批',
  serverCount: 2,
  bindingCount: 5,
  createTime: '2026-01-01',
  status: 'success'
})

const servers = ref([
  {
    id: 1,
    ip: '192.168.1.100',
    port: 22,
    user: 'deploy',
    authType: 'key',
    status: 'success',
    webRoot: '/var/www'
  },
  {
    id: 2,
    ip: '192.168.1.101',
    port: 22,
    user: 'deploy',
    authType: 'password',
    status: 'success',
    webRoot: '/var/www'
  }
])

const bindings = ref([
  {
    id: 1,
    projectName: 'admin-web',
    path: '/var/www/admin-web',
    version: 'v2.1.0-hotfix',
    lastDeployTime: '2 分钟前'
  },
  {
    id: 2,
    projectName: 'mobile-h5',
    path: '/var/www/mobile-h5',
    version: 'v1.5.0',
    lastDeployTime: '15 分钟前'
  },
  {
    id: 3,
    projectName: 'official-site',
    path: '/var/www/official',
    version: 'v2.9.0',
    lastDeployTime: '昨天'
  }
])

// Add Server Modal Logic
const showAddServerModal = ref(false)
const newServer = ref({
  ip: '',
  port: '22',
  user: '',
  authType: 'key',
  webRoot: '/var/www'
})

const openAddServerModal = () => {
  showAddServerModal.value = true
}

const handleAddServer = () => {
  alert('服务器添加成功！')
  showAddServerModal.value = false
  newServer.value = { ip: '', port: '22', user: '', authType: 'key', webRoot: '/var/www' }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div style="display: flex; align-items: center; gap: 16px;">
        <span class="status-tag" :class="`status-${environment.status}`" style="font-size: 14px; padding: 8px 16px;">
          ● 正常
        </span>
        <div>
          <h1 class="page-title">{{ environment.name }}</h1>
          <p class="page-description">{{ environment.type }} - {{ environment.description }}</p>
        </div>
      </div>
      <button class="btn btn-primary" @click="openAddServerModal">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        添加服务器
      </button>
    </div>

    <!-- 环境信息 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">环境信息</h3>
        <button class="btn btn-ghost">编辑</button>
      </div>
      <div class="card-body" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;">
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">环境类型</div>
          <div style="font-weight: 500;"><span class="tag">{{ environment.type }}</span></div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">服务器数量</div>
          <div style="font-weight: 500;">{{ environment.serverCount }} 台</div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">绑定工程数</div>
          <div style="font-weight: 500;">{{ environment.bindingCount }} 个</div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">创建时间</div>
          <div style="font-weight: 500;">{{ environment.createTime }}</div>
        </div>
      </div>
    </div>

    <!-- 服务器列表 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">服务器列表</h3>
      </div>
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>服务器</th>
              <th>连接状态</th>
              <th>认证方式</th>
              <th>Web 根目录</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="server in servers" :key="server.id">
              <td>
                <div>
                  <div style="font-weight: 500;"><code>{{ server.ip }}:{{ server.port }}</code></div>
                  <div style="font-size: 12px; color: var(--text-muted);">用户: {{ server.user }}</div>
                </div>
              </td>
              <td><span class="status-tag status-success">● 已连接</span></td>
              <td>
                <span class="tag">
                  <svg v-if="server.authType === 'key'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
                  <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  {{ server.authType === 'key' ? 'SSH 密钥' : '密码' }}
                </span>
              </td>
              <td><code>{{ server.webRoot }}</code></td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-ghost btn-sm">测试连接</button>
                  <button class="btn btn-ghost btn-sm">编辑</button>
                  <button class="btn btn-ghost btn-sm" style="color: var(--error);">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 绑定工程 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">绑定工程</h3>
      </div>
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>工程名称</th>
              <th>部署路径</th>
              <th>当前版本</th>
              <th>最近部署</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="binding in bindings" :key="binding.id">
              <td><router-link :to="`/projects/${binding.id}`" style="color: var(--primary-400); text-decoration: none; font-weight: 500;">{{ binding.projectName }}</router-link></td>
              <td><code>{{ binding.path }}</code></td>
              <td><span class="tag">{{ binding.version }}</span></td>
              <td style="color: var(--text-secondary);">{{ binding.lastDeployTime }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 添加服务器 modal -->
    <Modal
      :show="showAddServerModal"
      title="添加服务器"
      @close="showAddServerModal = false"
      @confirm="handleAddServer"
    >
      <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
        <div class="form-group">
          <label class="form-label">主机地址 <span class="required">*</span></label>
          <input type="text" class="form-input" v-model="newServer.ip" placeholder="192.168.1.100">
        </div>
        <div class="form-group">
          <label class="form-label">端口 <span class="required">*</span></label>
          <input type="text" class="form-input" v-model="newServer.port">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">用户名 <span class="required">*</span></label>
        <input type="text" class="form-input" v-model="newServer.user" placeholder="deploy">
      </div>
      <div class="form-group">
        <label class="form-label">认证方式 <span class="required">*</span></label>
        <select class="form-select" v-model="newServer.authType">
          <option value="key">SSH 密钥</option>
          <option value="password">密码</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Web 根目录 <span class="required">*</span></label>
        <input type="text" class="form-input" v-model="newServer.webRoot" placeholder="/var/www">
      </div>
    </Modal>
  </div>
</template>
