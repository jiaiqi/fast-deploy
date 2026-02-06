<script setup lang="ts">
import Sidebar from '../components/layout/Sidebar.vue'
import Header from '../components/layout/Header.vue'
</script>

<template>
  <div class="flex min-h-screen bg-background text-foreground">
    <Sidebar />
    <main class="flex-1 flex flex-col min-h-screen ml-[260px] transition-all">
      <Header />
      <div class="flex-1 p-8 overflow-y-auto">
        <router-view />
      </div>
    </main>
  </div>
</template>
