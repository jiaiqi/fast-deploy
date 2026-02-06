import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import Dashboard from '../views/Dashboard.vue'
import Login from '../views/Login.vue'

const routes = [
  {
    path: '/',
    component: DefaultLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: { title: '控制台' }
      },
      // Placeholders for sidebar links to avoid 404s
      {
        path: 'projects',
        name: 'Projects',
        component: () => import('../views/Projects.vue'),
        meta: { title: '工程列表' }
      },
      {
        path: 'projects/:id',
        name: 'ProjectDetail',
        component: () => import('../views/ProjectDetail.vue'),
        meta: { title: '工程详情' }
      },
      {
        path: 'projects/:id/artifacts',
        name: 'ProjectArtifacts',
        component: () => import('../views/ProjectArtifacts.vue'),
        meta: { title: '产物管理' }
      },
      {
        path: 'projects/:id/bindings',
        name: 'ProjectBindings',
        component: () => import('../views/ProjectBindings.vue'),
        meta: { title: '环境绑定' }
      },
      {
        path: 'settings/ssh-keys',
        name: 'SettingsSshKeys',
        component: () => import('../views/SettingsSshKeys.vue'),
        meta: { title: 'SSH 密钥' }
      },
      {
        path: 'settings/audit-logs',
        name: 'SettingsAuditLogs',
        component: () => import('../views/SettingsAuditLogs.vue'),
        meta: { title: '审计日志' }
      },
      {
        path: 'environments',
        name: 'Environments',
        component: () => import('../views/Environments.vue'),
        meta: { title: '环境列表' }
      },
      {
        path: 'environments/:id',
        name: 'EnvironmentDetail',
        component: () => import('../views/EnvironmentDetail.vue'),
        meta: { title: '环境详情' }
      },
      {
        path: 'deployments',
        name: 'Deployments',
        component: () => import('../views/Deployments.vue'),
        meta: { title: '部署历史' }
      },
      {
        path: 'deployments/:id',
        name: 'DeploymentDetail',
        component: () => import('../views/DeploymentDetail.vue'),
        meta: { title: '部署详情' }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

import { useUserStore } from '../store/modules/user'
import pinia from '../store'

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore(pinia)
  
  if (to.path === '/login') {
    next()
  } else {
    // Requires auth by default for all other routes
    if (userStore.token) {
      next()
    } else {
      next('/login')
    }
  }
})

export default router
