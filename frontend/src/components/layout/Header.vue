<script setup lang="ts">
</script>

<template>
  <header class="h-[70px] bg-card/60 backdrop-blur-xl border-b flex items-center justify-between px-8 sticky top-0 z-30 transition-all supports-[backdrop-filter]:bg-card/60">
    <div class="flex items-center gap-2 text-sm">
      <span class="font-medium text-foreground/80 tracking-wide">{{ $route.meta.title || 'Control Panel' }}</span>
    </div>
    <div class="flex items-center gap-5">
      <div class="flex items-center gap-3 px-3 py-1.5 rounded-full bg-secondary/50 hover:bg-secondary cursor-pointer transition-all border border-transparent hover:border-border">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md ring-2 ring-background">AD</div>
        <span class="text-xs font-medium pr-2">Admin</span>
      </div>
    </div>
  </header>
</template>
