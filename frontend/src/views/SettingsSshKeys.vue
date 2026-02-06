<script setup lang="ts">
import { ref } from 'vue'
import Modal from '../components/common/Modal.vue'

// Mock Data
const keys = ref([
  {
    id: 1,
    name: 'prod-server-key',
    fingerprint: 'SHA256:KBz...',
    associatedIps: ['192.168.1.100'],
    creator: '张三',
    createTime: '2026-01-10',
    lastUsed: '2 分钟前'
  },
  {
    id: 2,
    name: 'test-server-key',
    fingerprint: 'SHA256:XyZ...',
    associatedIps: ['192.168.1.101', '192.168.1.102'],
    creator: '李四',
    createTime: '2026-01-15',
    lastUsed: '15 分钟前'
  },
  {
    id: 3,
    name: 'dev-local-key',
    fingerprint: 'SHA256:AbC...',
    associatedIps: ['192.168.2.10'],
    creator: '王五',
    createTime: '2026-02-01',
    lastUsed: '昨天'
  }
])

// Add Modal
const showAddModal = ref(false)
const addForm = ref({
  name: '',
  privateKey: '',
  passphrase: ''
})

const openAddModal = () => {
  showAddModal.value = true
}

const handleAdd = () => {
  alert('密钥添加成功！')
  showAddModal.value = false
  addForm.value = { name: '', privateKey: '', passphrase: '' }
}

// Replace Modal
const showReplaceModal = ref(false)
const replaceForm = ref({
  id: 0,
  name: '',
  privateKey: '',
  passphrase: ''
})

const openReplaceModal = (key: any) => {
  replaceForm.value = {
    id: key.id,
    name: key.name,
    privateKey: '',
    passphrase: ''
  }
  showReplaceModal.value = true
}

const handleReplace = () => {
  alert('密钥已更换！')
  showReplaceModal.value = false
}

</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">SSH 密钥管理</h1>
        <p class="page-description">管理用于服务器连接的 SSH 密钥</p>
      </div>
      <button class="btn btn-primary" @click="openAddModal">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        添加密钥
      </button>
    </div>

    <!-- 安全提示 -->
    <div class="alert alert-info">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      <div>
        <strong>安全说明</strong>：所有私钥均使用 AES-256 加密存储，系统不保存明文私钥。建议定期更换密钥以确保安全。
      </div>
    </div>

    <!-- 密钥列表 -->
    <div class="card">
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>密钥别名</th>
              <th>关联服务器</th>
              <th>创建人</th>
              <th>创建时间</th>
              <th>最后使用</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="key in keys" :key="key.id">
              <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--primary-400);"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
                  <strong>{{ key.name }}</strong>
                </div>
              </td>
              <td>
                <div class="tag-group">
                  <span class="tag" v-for="ip in key.associatedIps" :key="ip">{{ ip }}</span>
                </div>
              </td>
              <td>{{ key.creator }}</td>
              <td style="color: var(--text-secondary);">{{ key.createTime }}</td>
              <td style="color: var(--text-secondary);">{{ key.lastUsed }}</td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-ghost btn-sm">公钥</button>
                  <button class="btn btn-ghost btn-sm" @click="openReplaceModal(key)">更换</button>
                  <button class="btn btn-ghost btn-sm" style="color: var(--error);">删除</button>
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
      title="添加 SSH 密钥" 
      @close="showAddModal = false"
      @confirm="handleAdd"
      width="560px"
    >
      <div class="form-group">
        <label class="form-label">密钥别名 <span class="required">*</span></label>
        <input type="text" class="form-input" placeholder="如：prod-server-key" v-model="addForm.name">
        <div class="form-hint">别名用于标识密钥，需唯一</div>
      </div>
      <div class="form-group">
        <label class="form-label">私钥内容 <span class="required">*</span></label>
        <textarea class="form-input" rows="8" placeholder="-----BEGIN OPENSSH PRIVATE KEY-----&#10;...&#10;-----END OPENSSH PRIVATE KEY-----" style="font-family: 'JetBrains Mono', monospace; font-size: 12px;" v-model="addForm.privateKey"></textarea>
        <div class="form-hint">支持 RSA、Ed25519 等格式，密钥将加密存储</div>
      </div>
      <div class="form-group">
        <label class="form-label">密钥密码（如有）</label>
        <input type="password" class="form-input" placeholder="如果私钥有密码保护，请输入" v-model="addForm.passphrase">
      </div>
    </Modal>
    
    <!-- Replace Modal -->
    <Modal 
      :show="showReplaceModal" 
      title="更换密钥" 
      @close="showReplaceModal = false"
      @confirm="handleReplace"
      width="560px"
    >
      <div class="alert alert-warning">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        <div>更换密钥后，原密钥将立即失效。请确保新密钥已正确配置到目标服务器！</div>
      </div>
      <div class="form-group">
        <label class="form-label">密钥别名</label>
        <input type="text" class="form-input" :value="replaceForm.name" disabled>
      </div>
      <div class="form-group">
        <label class="form-label">新私钥内容 <span class="required">*</span></label>
        <textarea class="form-input" rows="8" placeholder="粘贴新的私钥内容..." style="font-family: 'JetBrains Mono', monospace; font-size: 12px;" v-model="replaceForm.privateKey"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">密钥密码（如有）</label>
        <input type="password" class="form-input" placeholder="如果私钥有密码保护，请输入" v-model="replaceForm.passphrase">
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.tag-group {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
}
</style>
