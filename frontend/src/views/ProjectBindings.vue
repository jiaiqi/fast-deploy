<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import Modal from '../components/common/Modal.vue'

const route = useRoute()
const projectId = route.params.id

// Mock Data
const project = ref({
  id: 1,
  name: 'admin-web',
  description: '后台管理系统',
})

const bindings = ref([
  {
    id: 1,
    envName: '生产环境',
    envCode: 'production',
    path: '/var/www/admin-web',
    version: 'v2.1.0-hotfix',
    lastDeployTime: '2 分钟前',
    status: 'success'
  },
  {
    id: 2,
    envName: '测试环境',
    envCode: 'test',
    path: '/var/www/admin-test',
    version: 'v2.1.0',
    lastDeployTime: '1 小时前',
    status: 'success'
  },
  {
    id: 3,
    envName: '开发环境',
    envCode: 'development',
    path: '/var/www/admin-dev',
    version: 'v2.2.0-dev',
    lastDeployTime: '昨天 16:00',
    status: 'success'
  }
])

// Add Modal
const showAddModal = ref(false)
const addForm = ref({
  envId: '',
  path: ''
})

const openAddModal = () => {
  showAddModal.value = true
}

const handleAdd = () => {
  alert('绑定添加成功！')
  showAddModal.value = false
  addForm.value = { envId: '', path: '' }
}

// Edit Modal
const showEditModal = ref(false)
const editForm = ref({
  envName: '',
  path: ''
})

const openEditModal = (binding: any) => {
  editForm.value = {
    envName: binding.envName,
    path: binding.path
  }
  showEditModal.value = true
}

const handleEditSave = () => {
  alert('保存成功！')
  showEditModal.value = false
}

</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">环境绑定配置</h1>
        <p class="page-description">管理 {{ project.name }} 与各部署环境的绑定关系</p>
      </div>
      <button class="btn btn-primary" @click="openAddModal">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        添加绑定
      </button>
    </div>

    <!-- Tabs -->
    <div class="tabs">
      <router-link :to="`/projects/${projectId}`" class="tab-item">概览</router-link>
      <router-link :to="`/projects/${projectId}/artifacts`" class="tab-item">产物管理</router-link>
      <router-link :to="`/projects/${projectId}/bindings`" class="tab-item active">环境绑定</router-link>
      <router-link :to="`/deployments`" class="tab-item">部署历史</router-link>
    </div>

    <!-- 绑定列表 -->
    <div class="card">
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>环境</th>
              <th>状态</th>
              <th>部署路径</th>
              <th>当前版本</th>
              <th>最后部署</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in bindings" :key="item.id">
              <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="status-tag status-success" style="padding: 4px 8px;">●</span>
                  <div>
                    <div style="font-weight: 500;">{{ item.envName }}</div>
                    <div style="font-size: 12px; color: var(--text-muted);">{{ item.envCode }}</div>
                  </div>
                </div>
              </td>
              <td><span class="status-tag status-success">正常</span></td>
              <td><code>{{ item.path }}</code></td>
              <td><span class="tag">{{ item.version }}</span></td>
              <td style="color: var(--text-secondary);">{{ item.lastDeployTime }}</td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-ghost btn-sm" @click="openEditModal(item)">编辑</button>
                  <button class="btn btn-ghost btn-sm" style="color: var(--error);">解绑</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Modal -->
    <Modal 
      :show="showAddModal" 
      title="添加环境绑定" 
      @close="showAddModal = false"
      @confirm="handleAdd"
    >
      <div class="form-group">
        <label class="form-label">选择环境 <span class="required">*</span></label>
        <select class="form-select" v-model="addForm.envId">
          <option value="">请选择</option>
          <option value="1">预发布环境</option>
        </select>
        <div class="form-hint">仅显示未绑定的环境</div>
      </div>
      <div class="form-group">
        <label class="form-label">部署路径 <span class="required">*</span></label>
        <input type="text" class="form-input" placeholder="/var/www/project-name" v-model="addForm.path">
        <div class="form-hint">服务器上的绝对路径</div>
      </div>
    </Modal>
    
    <!-- Edit Modal -->
    <Modal 
      :show="showEditModal" 
      title="编辑绑定配置" 
      @close="showEditModal = false"
      @confirm="handleEditSave"
    >
      <div class="form-group">
        <label class="form-label">环境</label>
        <input type="text" class="form-input" :value="editForm.envName" disabled>
      </div>
      <div class="form-group">
        <label class="form-label">部署路径 <span class="required">*</span></label>
        <input type="text" class="form-input" v-model="editForm.path">
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 24px;
}

.tab-item {
  padding: 12px 0;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.tab-item:hover {
  color: var(--primary-400);
}

.tab-item.active {
  color: var(--primary-400);
  border-bottom-color: var(--primary-400);
  font-weight: 500;
}
</style>
