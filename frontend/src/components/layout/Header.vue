<script setup lang="ts">
</script>

<template>
  <header class="header">
    <div class="header-left">
      <div class="breadcrumb">
        <span class="current">{{ $route.meta.title || 'Control Panel' }}</span>
      </div>
    </div>
    <div class="header-right">
      <div class="user-info">
        <div class="user-avatar">AD</div>
        <span>Admin</span>
      </div>
    </div>
  </header>
</template>
