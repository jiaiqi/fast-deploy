<script setup lang="ts">
import { ref } from 'vue'
import Modal from '../components/common/Modal.vue'

const showCreateModal = ref(false)
const newEnv = ref({
  name: '',
  type: '',
  description: ''
})

const environments = ref([
  {
    id: 1,
    name: '生产环境',
    type: 'production',
    typeName: 'production',
    description: '线上正式环境，部署前需审批',
    serverCount: 2,
    projectCount: 5,
    status: 'success'
  },
  {
    id: 2,
    name: '测试环境',
    type: 'test',
    typeName: 'test',
    description: 'QA 测试专用环境',
    serverCount: 1,
    projectCount: 4,
    status: 'success'
  },
  {
    id: 3,
    name: '预发布环境',
    type: 'staging',
    typeName: 'staging',
    description: '上线前最后验证',
    serverCount: 1,
    projectCount: 3,
    status: 'warning'
  },
  {
    id: 4,
    name: '开发环境',
    type: 'development',
    typeName: 'development',
    description: '开发联调环境',
    serverCount: 1,
    projectCount: 8,
    status: 'success'
  }
])

const handleCreate = () => {
  console.log('Create environment', newEnv.value)
  showCreateModal.value = false
  // Reset form
  newEnv.value = { name: '', type: '', description: '' }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">环境管理</h1>
        <p class="page-description">配置不同的部署目标环境，管理相关服务器</p>
      </div>
      <button class="btn btn-primary" @click="showCreateModal = true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        创建环境
      </button>
    </div>

    <div class="env-cards">
      <div 
        v-for="env in environments" 
        :key="env.id" 
        class="env-card" 
        @click="$router.push(`/environments/${env.id}`)"
      >
        <div class="env-header">
          <div class="env-name">
            <span class="status-tag" :class="`status-${env.status}`" style="padding: 4px 8px;">●</span>
            {{ env.name }}
          </div>
          <span class="env-type">{{ env.type }}</span>
        </div>
        <p style="color: var(--text-secondary); font-size: 14px;">{{ env.description }}</p>
        <div class="env-stats">
          <div class="env-stat">
            <div class="env-stat-value">{{ env.serverCount }}</div>
            <div class="env-stat-label">服务器</div>
          </div>
          <div class="env-stat">
            <div class="env-stat-value">{{ env.projectCount }}</div>
            <div class="env-stat-label">绑定工程</div>
          </div>
        </div>
      </div>
    </div>

    <Modal 
      :show="showCreateModal" 
      title="创建环境" 
      @close="showCreateModal = false"
      @confirm="handleCreate"
    >
      <div class="form-group">
        <label class="form-label">环境名称 <span class="required">*</span></label>
        <input type="text" class="form-input" v-model="newEnv.name" placeholder="如：生产环境、测试环境">
      </div>
      <div class="form-group">
        <label class="form-label">环境类型 <span class="required">*</span></label>
        <select class="form-select" v-model="newEnv.type">
          <option value="">请选择</option>
          <option value="production">production - 生产</option>
          <option value="staging">staging - 预发布</option>
          <option value="test">test - 测试</option>
          <option value="development">development - 开发</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">环境描述</label>
        <textarea class="form-input" v-model="newEnv.description" rows="3" placeholder="描述该环境的用途..."></textarea>
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.env-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

.env-card {
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  padding: 24px;
  transition: all var(--transition-normal);
  cursor: pointer;
}

.env-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--border-hover);
}

.env-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.env-name {
  font-size: 18px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
}

.env-type {
  font-size: 12px;
  background: var(--bg-glass);
  padding: 4px 10px;
  border-radius: 6px;
  color: var(--text-secondary);
}

.env-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.env-stat {
  text-align: center;
}

.env-stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.env-stat-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
}
</style>
