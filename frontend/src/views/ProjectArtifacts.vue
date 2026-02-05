<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Modal from '../components/common/Modal.vue'

const route = useRoute()
const router = useRouter()
const projectId = route.params.id

// Mock Data
const project = ref({
  id: 1,
  name: 'admin-web',
  description: '后台管理系统',
})

const artifacts = ref([
  {
    id: 1,
    version: 'v2.1.0-hotfix',
    filename: 'admin-web-v2.1.0-hotfix.zip',
    size: '2.3 MB',
    uploader: '张三',
    uploadTime: '2026-02-05 10:28',
    status: 'deployed',
    statusText: '已部署'
  },
  {
    id: 2,
    version: 'v2.1.0',
    filename: 'admin-web-v2.1.0.zip',
    size: '2.2 MB',
    uploader: '张三',
    uploadTime: '2026-02-04 16:00',
    status: 'available',
    statusText: '可用'
  },
  {
    id: 3,
    version: 'v2.0.9',
    filename: 'admin-web-v2.0.9.zip',
    size: '2.1 MB',
    uploader: '李四',
    uploadTime: '2026-02-03 14:30',
    status: 'available',
    statusText: '可用'
  }
])

// Upload Modal
const showUploadModal = ref(false)
const uploadForm = ref({
  version: '',
  file: null as File | null,
  note: ''
})

const openUploadModal = () => {
  showUploadModal.value = true
}

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    uploadForm.value.file = target.files[0]
  }
}

const handleUpload = () => {
  alert('上传成功！')
  showUploadModal.value = false
  uploadForm.value = { version: '', file: null, note: '' }
}

// Deploy Modal (Simple version for now)
const handleDeploy = () => {
  alert('部署任务已创建！')
  router.push('/deployments/new') // Assuming we might have a new deployment page or just alert
}

</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">产物管理</h1>
        <p class="page-description">{{ project.name }} 的构建产物列表</p>
      </div>
      <button class="btn btn-primary" @click="openUploadModal">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        上传产物
      </button>
    </div>

    <!-- Tabs -->
    <div class="tabs">
      <router-link :to="`/projects/${projectId}`" class="tab-item">概览</router-link>
      <router-link :to="`/projects/${projectId}/artifacts`" class="tab-item active">产物管理</router-link>
      <router-link :to="`/projects/${projectId}/bindings`" class="tab-item">环境绑定</router-link>
      <router-link :to="`/deployments`" class="tab-item">部署历史</router-link>
    </div>

    <!-- 产物列表 -->
    <div class="card">
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>版本号</th>
              <th>文件名</th>
              <th>大小</th>
              <th>上传人</th>
              <th>上传时间</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in artifacts" :key="item.id">
              <td><span class="tag" :style="item.status === 'deployed' ? 'background: var(--gradient-primary); color: white;' : ''">{{ item.version }}</span></td>
              <td><code>{{ item.filename }}</code></td>
              <td>{{ item.size }}</td>
              <td>{{ item.uploader }}</td>
              <td style="color: var(--text-secondary);">{{ item.uploadTime }}</td>
              <td>
                <span :class="['status-tag', item.status === 'deployed' ? 'status-success' : 'status-default']">
                  {{ item.statusText }}
                </span>
              </td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-ghost btn-sm" @click="handleDeploy">部署</button>
                  <button class="btn btn-ghost btn-sm">下载</button>
                  <button class="btn btn-ghost btn-sm" style="color: var(--error);">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="pagination">
      <span class="pagination-info">共 3 条</span>
      <div class="pagination-item">‹</div>
      <div class="pagination-item active">1</div>
      <div class="pagination-item">›</div>
    </div>

    <!-- Upload Modal -->
    <Modal 
      :show="showUploadModal" 
      title="上传构建产物" 
      @close="showUploadModal = false"
      @confirm="handleUpload"
      confirmText="上传"
    >
      <div class="form-group">
        <label class="form-label">版本号 <span class="required">*</span></label>
        <input type="text" class="form-input" placeholder="如：v2.2.0" v-model="uploadForm.version">
        <div class="form-hint">推荐使用语义化版本号，如 v1.0.0</div>
      </div>
      <div class="form-group">
        <label class="form-label">选择文件 <span class="required">*</span></label>
        <div class="upload-area">
            <input type="file" @change="handleFileChange" style="display: none;" id="file-upload">
            <label for="file-upload" style="cursor: pointer; width: 100%; display: flex; flex-direction: column; align-items: center;">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--primary-400); margin-bottom: 12px;">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <p style="color: var(--text-primary); font-weight: 500; margin-bottom: 4px;">
                    {{ uploadForm.file ? uploadForm.file.name : '点击或拖拽文件到此处' }}
                </p>
                <p style="color: var(--text-muted); font-size: 13px;">支持 .zip, .tar.gz 格式, 最大 100MB</p>
            </label>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">备注</label>
        <textarea class="form-input" rows="2" placeholder="可选：描述本次构建的变更内容" v-model="uploadForm.note"></textarea>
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

.upload-area {
  border: 2px dashed var(--border-color);
  border-radius: 8px;
  padding: 32px;
  text-align: center;
  transition: all 0.2s;
}

.upload-area:hover {
  border-color: var(--primary-400);
  background: var(--bg-secondary);
}
</style>
