<script setup lang="ts">
// Dashboard logic placeholder
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1 class="page-title">欢迎回来，张三 👋</h1>
        <p class="page-description">这是您的部署管理控制台，快速查看项目状态和最近活动</p>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon purple">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <h3>12</h3>
          <p>工程总数</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
          </svg>
        </div>
        <div class="stat-content">
          <h3>5</h3>
          <p>部署环境</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon orange">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
          </svg>
        </div>
        <div class="stat-content">
          <h3>156</h3>
          <p>本月部署</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <div class="stat-content">
          <h3>98.7%</h3>
          <p>部署成功率</p>
        </div>
      </div>
    </div>

    <!-- 快捷操作 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">快捷操作</h3>
      </div>
      <div class="card-body" style="display: flex; gap: 16px; flex-wrap: wrap;">
        <router-link to="/projects/create" class="btn btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          创建工程
        </router-link>
        <router-link to="/projects" class="btn btn-default">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          上传产物部署
        </router-link>
        <router-link to="/environments" class="btn btn-default">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
          </svg>
          管理环境
        </router-link>
      </div>
    </div>

    <!-- 最近部署 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">最近部署</h3>
        <router-link to="/deployments" class="btn btn-ghost">查看全部 →</router-link>
      </div>
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>工程名称</th>
              <th>目标环境</th>
              <th>触发方式</th>
              <th>状态</th>
              <th>操作人</th>
              <th>时间</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><router-link to="/projects/1" style="color: var(--primary-400); text-decoration: none; font-weight: 500;">admin-web</router-link></td>
              <td>生产环境</td>
              <td><span class="tag">手动上传</span></td>
              <td><span class="status-tag status-success">✓ 成功</span></td>
              <td>张三</td>
              <td style="color: var(--text-secondary);">2 分钟前</td>
            </tr>
            <tr>
              <td><a href="#" style="color: var(--primary-400); text-decoration: none; font-weight: 500;">mobile-h5</a></td>
              <td>测试环境</td>
              <td><span class="tag">手动上传</span></td>
              <td><span class="status-tag status-success">✓ 成功</span></td>
              <td>李四</td>
              <td style="color: var(--text-secondary);">15 分钟前</td>
            </tr>
            <tr>
              <td><a href="#" style="color: var(--primary-400); text-decoration: none; font-weight: 500;">official-site</a></td>
              <td>预发布环境</td>
              <td><span class="tag">手动上传</span></td>
              <td><span class="status-tag status-warning">⏳ 部署中</span></td>
              <td>王五</td>
              <td style="color: var(--text-secondary);">刚刚</td>
            </tr>
            <tr>
              <td><a href="#" style="color: var(--primary-400); text-decoration: none; font-weight: 500;">dashboard-v2</a></td>
              <td>开发环境</td>
              <td><span class="tag">手动上传</span></td>
              <td><span class="status-tag status-danger">✕ 失败</span></td>
              <td>张三</td>
              <td style="color: var(--text-secondary);">1 小时前</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 工程概览 -->
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">工程概览</h3>
        <router-link to="/projects" class="btn btn-ghost">管理工程 →</router-link>
      </div>
      <div class="card-body" style="padding: 0;">
        <table class="table">
          <thead>
            <tr>
              <th>工程名称</th>
              <th>框架</th>
              <th>绑定环境数</th>
              <th>最近部署</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div style="font-weight: 500;">admin-web</div>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">后台管理系统</div>
              </td>
              <td><span class="tag">Vue 2</span></td>
              <td>3</td>
              <td style="color: var(--text-secondary);">2 分钟前</td>
              <td>
                <div class="action-btns">
                  <router-link to="/projects/1" class="btn btn-ghost btn-sm">详情</router-link>
                  <router-link to="/projects/1/artifacts" class="btn btn-ghost btn-sm">产物</router-link>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
