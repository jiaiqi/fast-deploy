<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Modal from '../components/common/Modal.vue'

// const route = useRoute()
const router = useRouter()
// const projectId = route.params.id

// Mock Data
const project = ref({
  id: 1,
  name: 'admin-web',
  description: '后台管理系统',
  framework: 'Vue 2',
  buildDir: 'dist',
  buildCmd: 'npm run build',
  createTime: '2026-01-15',
  bindingCount: 3,
  artifactCount: 8
})

const bindings = ref([
  {
    id: 1,
    envName: '生产环境',
    path: '/var/www/admin-web',
    version: 'v2.1.0-hotfix',
    status: 'success'
  },
  {
    id: 2,
    envName: '测试环境',
    path: '/var/www/admin-test',
    version: 'v2.1.0',
    status: 'success'
  },
  {
    id: 3,
    envName: '开发环境',
    path: '/var/www/admin-dev',
    version: 'v2.2.0-dev',
    status: 'success'
  }
])

const recentDeployments = ref([
  {
    id: 'deploy-1024',
    version: 'v2.1.0-hotfix',
    envName: '生产环境',
    status: 'success',
    operator: '张三',
    duration: '45s',
    time: '2 分钟前'
  },
  {
    id: 'deploy-1020',
    version: 'v2.1.0',
    envName: '测试环境',
    status: 'success',
    operator: '张三',
    duration: '38s',
    time: '1 小时前'
  },
  {
    id: 'deploy-1018',
    version: 'v2.2.0-dev',
    envName: '开发环境',
    status: 'success',
    operator: '李四',
    duration: '42s',
    time: '昨天 16:00'
  }
])

// Deploy Modal Logic
const showDeployModal = ref(false)
const deployForm = ref({
  version: '',
  envId: ''
})

const openDeployModal = () => {
  showDeployModal.value = true
}

const handleDeploy = () => {
  alert('部署任务已创建！')
  showDeployModal.value = false
  deployForm.value = { version: '', envId: '' }
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">{{ project.name }}</h1>
        <p class="page-description">{{ project.description }}</p>
      </div>
      <div style="display: flex; gap: 12px;">
        <button class="btn btn-default">编辑工程</button>
        <button class="btn btn-primary" @click="openDeployModal">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          上传产物部署
        </button>
      </div>
    </div>

    <!-- Tabs -->
    <div class="tabs">
      <router-link :to="`/projects/${project.id}`" class="tab-item active">概览</router-link>
      <router-link :to="`/projects/${project.id}/artifacts`" class="tab-item">产物管理</router-link>
      <router-link :to="`/projects/${project.id}/bindings`" class="tab-item">环境绑定</router-link>
      <router-link :to="`/deployments`" class="tab-item">部署历史</router-link>
    </div>

    <!-- 基本信息 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">基本信息</h3>
      </div>
      <div class="card-body" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">框架类型</div>
          <div style="font-weight: 500;"><span class="tag">{{ project.framework }}</span></div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">构建目录</div>
          <div style="font-weight: 500;"><code>{{ project.buildDir }}</code></div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">创建时间</div>
          <div style="font-weight: 500;">{{ project.createTime }}</div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">构建命令</div>
          <div style="font-weight: 500;"><code>{{ project.buildCmd }}</code></div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">绑定环境</div>
          <div style="font-weight: 500;">{{ project.bindingCount }} 个</div>
        </div>
        <div>
          <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">产物数量</div>
          <div style="font-weight: 500;">{{ project.artifactCount }} 个</div>
        </div>
      </div>
    </div>

    <!-- 环境绑定 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">环境绑定</h3>
        <button class="btn btn-ghost">管理绑定 →</button>
      </div>
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>环境名称</th>
              <th>部署路径</th>
              <th>最近部署版本</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="binding in bindings" :key="binding.id">
              <td><span class="status-tag status-success" style="padding: 4px 8px; margin-right: 8px;">●</span> {{ binding.envName }}</td>
              <td><code>{{ binding.path }}</code></td>
              <td><span class="tag">{{ binding.version }}</span></td>
              <td><span class="status-tag status-success">正常</span></td>
              <td><button class="btn btn-ghost btn-sm" @click="openDeployModal">快速部署</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 最近部署 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">最近部署</h3>
        <button class="btn btn-ghost" @click="router.push('/deployments')">查看全部 →</button>
      </div>
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>版本</th>
              <th>环境</th>
              <th>状态</th>
              <th>操作人</th>
              <th>耗时</th>
              <th>时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="deploy in recentDeployments" :key="deploy.id">
              <td><span class="tag">{{ deploy.version }}</span></td>
              <td>{{ deploy.envName }}</td>
              <td><span class="status-tag status-success">✓ 成功</span></td>
              <td>{{ deploy.operator }}</td>
              <td>{{ deploy.duration }}</td>
              <td style="color: var(--text-secondary);">{{ deploy.time }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 快速部署弹窗 -->
    <Modal 
      :show="showDeployModal" 
      title="快速部署" 
      @close="showDeployModal = false"
      @confirm="handleDeploy"
    >
      <div class="form-group">
        <label class="form-label">选择产物版本 <span class="required">*</span></label>
        <select class="form-select" v-model="deployForm.version">
          <option value="">请选择</option>
          <option value="1">v2.1.0-hotfix (2.3 MB) - 最新</option>
          <option value="2">v2.1.0 (2.2 MB)</option>
          <option value="3">v2.0.9 (2.1 MB)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">目标环境 <span class="required">*</span></label>
        <select class="form-select" v-model="deployForm.envId">
          <option value="">请选择</option>
          <option value="1">生产环境</option>
          <option value="2">测试环境</option>
          <option value="3">开发环境</option>
        </select>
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
