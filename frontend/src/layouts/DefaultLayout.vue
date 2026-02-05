<script setup lang="ts">
import Sidebar from '../components/layout/Sidebar.vue'
import Header from '../components/layout/Header.vue'
</script>

<template>
  <div class="app-container">
    <Sidebar />
    <main class="main-container">
      <Header />
      <div class="content">
        <router-view />
      </div>
    </main>
  </div>
</template>
