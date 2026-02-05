<script setup lang="ts">
import { ref } from 'vue'
// import { useRoute } from 'vue-router'
import Modal from '../components/common/Modal.vue'

// const route = useRoute()
// const deployId = route.params.id

const deployment = ref({
  id: 'deploy-1024',
  projectName: 'admin-web',
  projectId: 1,
  version: 'v2.1.0-hotfix',
  envName: '生产环境',
  type: 'production',
  status: 'success',
  operator: '张三',
  duration: '45s',
  time: '2 分钟前',
  trigger: '手动上传'
})

const steps = ref([
  { label: '准备中', status: 'done' },
  { label: '上传文件', status: 'done' },
  { label: '解压部署', status: 'done' },
  { label: '完成', status: 'done' }
])

const serverStatus = ref([
  { ip: '192.168.1.100', status: 'success', duration: '22s' },
  { ip: '192.168.1.101', status: 'success', duration: '23s' }
])

const logs = ref([
  { time: '[10:30:00]', level: 'info', message: '开始部署任务 deploy-1024' },
  { time: '[10:30:00]', level: 'info', message: '工程: admin-web | 版本: v2.1.0-hotfix | 环境: 生产环境' },
  { time: '[10:30:01]', level: '', message: '正在连接服务器 192.168.1.100...' },
  { time: '[10:30:02]', level: 'success', message: '✓ 服务器 192.168.1.100 连接成功' },
  { time: '[10:30:02]', level: '', message: '正在连接服务器 192.168.1.101...' },
  { time: '[10:30:03]', level: 'success', message: '✓ 服务器 192.168.1.101 连接成功' },
  { time: '[10:30:03]', level: 'info', message: '开始上传产物文件...' },
  { time: '[10:30:05]', level: '', message: '→ 192.168.1.100: 上传中 admin-web-v2.1.0-hotfix.zip (2.3 MB)' },
  { time: '[10:30:05]', level: '', message: '→ 192.168.1.101: 上传中 admin-web-v2.1.0-hotfix.zip (2.3 MB)' },
  { time: '[10:30:15]', level: 'success', message: '✓ 192.168.1.100: 上传完成' },
  { time: '[10:30:16]', level: 'success', message: '✓ 192.168.1.101: 上传完成' },
  { time: '[10:30:16]', level: 'info', message: '开始解压部署...' },
  { time: '[10:30:17]', level: '', message: '→ 192.168.1.100: 备份当前版本...' },
  { time: '[10:30:18]', level: '', message: '→ 192.168.1.101: 备份当前版本...' },
  { time: '[10:30:20]', level: '', message: '→ 192.168.1.100: 解压新版本到 /var/www/admin-web' },
  { time: '[10:30:21]', level: '', message: '→ 192.168.1.101: 解压新版本到 /var/www/admin-web' },
  { time: '[10:30:22]', level: 'success', message: '✓ 192.168.1.100: 部署完成' },
  { time: '[10:30:23]', level: 'success', message: '✓ 192.168.1.101: 部署完成' },
  { time: '[10:30:45]', level: 'success', message: '✓ 部署任务完成，总耗时 45s' }
])

// Rollback Modal Logic
const showRollbackModal = ref(false)
const rollbackVersion = ref('1')

const openRollbackModal = () => {
  showRollbackModal.value = true
}

const handleRollback = () => {
  alert('回滚任务已创建！')
  showRollbackModal.value = false
}
</script>

<template>
  <div>
    <div class="page-header">
      <div style="display: flex; align-items: center; gap: 16px;">
        <span class="status-tag status-success" style="font-size: 14px; padding: 8px 16px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;"><polyline points="20 6 9 17 4 12"/></svg>
          部署成功
        </span>
        <div>
          <h1 class="page-title" style="font-size: 24px;">{{ deployment.id }}</h1>
          <p class="page-description">{{ deployment.projectName }} → {{ deployment.envName }}</p>
        </div>
      </div>
      <button class="btn btn-default" @click="openRollbackModal" style="color: var(--warning);">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
        回滚
      </button>
    </div>

    <!-- 部署进度 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">部署进度</h3>
      </div>
      <div class="card-body">
        <div class="deploy-progress">
          <div v-for="(step, index) in steps" :key="index" class="progress-step">
            <div class="step-circle" :class="step.status">✓</div>
            <span class="step-label">{{ step.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 部署信息 -->
    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">部署信息</h3>
        </div>
        <div class="card-body" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
          <div>
            <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">工程</div>
            <div style="font-weight: 500;">
              <router-link :to="`/projects/${deployment.projectId}`" style="color: var(--primary-400); text-decoration: none;">
                {{ deployment.projectName }}
              </router-link>
            </div>
          </div>
          <div>
            <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">版本</div>
            <div style="font-weight: 500;"><span class="tag">{{ deployment.version }}</span></div>
          </div>
          <div>
            <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">目标环境</div>
            <div style="font-weight: 500;">{{ deployment.envName }}</div>
          </div>
          <div>
            <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">触发方式</div>
            <div style="font-weight: 500;">{{ deployment.trigger }}</div>
          </div>
          <div>
            <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">操作人</div>
            <div style="font-weight: 500;">{{ deployment.operator }}</div>
          </div>
          <div>
            <div style="color: var(--text-muted); font-size: 13px; margin-bottom: 4px;">耗时</div>
            <div style="font-weight: 500;">{{ deployment.duration }}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">服务器状态</h3>
        </div>
        <div class="card-body" style="padding: 0;">
          <table class="table">
            <thead>
              <tr>
                <th>服务器</th>
                <th>状态</th>
                <th>耗时</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="server in serverStatus" :key="server.ip">
                <td><code>{{ server.ip }}</code></td>
                <td><span class="status-tag status-success">✓ 成功</span></td>
                <td>{{ server.duration }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- 部署日志 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">部署日志</h3>
        <div style="display: flex; gap: 12px;">
          <label style="display: flex; align-items: center; gap: 6px; color: var(--text-secondary); font-size: 13px;">
            <input type="checkbox" checked style="accent-color: var(--primary-500);"> 自动滚动
          </label>
          <button class="btn btn-default btn-sm">下载日志</button>
        </div>
      </div>
      <div class="card-body" style="padding: 0;">
        <div class="log-viewer">
          <div v-for="(log, index) in logs" :key="index" class="log-line" :class="log.level">
            {{ log.time }} {{ log.message }}
          </div>
        </div>
      </div>
    </div>

    <!-- 回滚 Modal -->
    <Modal
      :show="showRollbackModal"
      title="确认回滚"
      @close="showRollbackModal = false"
      @confirm="handleRollback"
    >
      <div class="alert alert-warning">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        <div>
          <strong>警告</strong>：回滚将把生产环境恢复到上一个版本 (v2.0.9)，请确认操作！
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">回滚目标版本</label>
        <select class="form-select" v-model="rollbackVersion">
          <option value="1">v2.0.9 - 上一个版本</option>
          <option value="2">v2.0.8</option>
          <option value="3">v2.0.7</option>
        </select>
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.deploy-progress {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
}

.progress-step::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 20px;
  width: 120px;
  height: 2px;
  background: var(--border-color);
  transform: translateX(20px);
}

.progress-step:last-child::after {
  display: none;
}

.step-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-glass);
  border: 2px solid var(--border-color);
  font-weight: 600;
}

.step-circle.done {
  background: var(--gradient-accent);
  border-color: var(--accent-500);
  color: white;
}

.step-label {
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
}

.log-viewer {
  background: #0f172a;
  color: #e2e8f0;
  font-family: 'Fira Code', monospace;
  font-size: 13px;
  padding: 16px;
  height: 400px;
  overflow-y: auto;
  line-height: 1.6;
}

.log-line {
  padding: 2px 0;
  border-bottom: 1px solid transparent;
}

.log-line:hover {
  background: rgba(255, 255, 255, 0.05);
}

.log-line.info { color: var(--primary-400); }
.log-line.success { color: var(--accent-500); }
.log-line.error { color: var(--error); }

.alert {
  padding: 12px 16px;
  border-radius: var(--border-radius-md);
  margin-bottom: 20px;
  display: flex;
  gap: 12px;
  font-size: 14px;
  line-height: 1.5;
}

.alert-warning {
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.2);
  color: #fbbf24;
}
</style>
