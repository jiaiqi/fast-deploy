<script setup lang="ts">
import ThemeCustomizer from '@/components/ThemeCustomizer.vue'
import SessionExpiredOverlay from '@/components/SessionExpiredOverlay.vue'
</script>

<template>
  <div class="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/20 selection:text-primary">
    <SessionExpiredOverlay />
    <div class="fixed top-4 right-4 z-50">
      <ThemeCustomizer />
    </div>
    <router-view />
  </div>
</template>
