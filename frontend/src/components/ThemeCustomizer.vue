<script setup lang="ts">
import { ref, watch } from 'vue'
import { useColorMode, useStorage } from '@vueuse/core'
import { Moon, Sun, Monitor, Paintbrush } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const mode = useColorMode()
const themeColor = useStorage('theme-color', 'theme-zinc')
const radius = useStorage('theme-radius', 0.5)

const colors = [
  { name: 'Zinc', class: 'theme-zinc', activeColor: 'bg-zinc-900' },
  { name: 'Red', class: 'theme-red', activeColor: 'bg-red-500' },
  { name: 'Orange', class: 'theme-orange', activeColor: 'bg-orange-500' },
  { name: 'Green', class: 'theme-green', activeColor: 'bg-green-500' },
  { name: 'Blue', class: 'theme-blue', activeColor: 'bg-blue-600' },
  { name: 'Yellow', class: 'theme-yellow', activeColor: 'bg-yellow-500' },
  { name: 'Violet', class: 'theme-violet', activeColor: 'bg-violet-500' },
]

const radii = [0, 0.3, 0.5, 0.75, 1.0]

// Apply theme class to body
watch(themeColor, (newTheme, oldTheme) => {
  if (oldTheme) document.body.classList.remove(oldTheme)
  if (newTheme && newTheme !== 'theme-zinc') document.body.classList.add(newTheme)
}, { immediate: true })

// Apply radius variable
watch(radius, (newRadius) => {
  document.documentElement.style.setProperty('--radius', `${newRadius}rem`)
}, { immediate: true })

const isOpen = ref(false)
</script>

<template>
  <div class="relative">
    <Button variant="outline" size="icon" @click="isOpen = !isOpen" class="rounded-full shadow-md bg-background">
      <Paintbrush class="w-4 h-4" />
    </Button>

    <div v-if="isOpen" class="absolute right-0 top-12 z-50 w-80">
      <div class="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" @click="isOpen = false"></div>
      <Card class="relative z-50 p-6 space-y-6 shadow-xl border-2">
        <div class="space-y-1">
          <h4 class="font-semibold leading-none tracking-tight">Theme Customizer</h4>
          <p class="text-xs text-muted-foreground">Customize your UI experience</p>
        </div>

        <div class="space-y-4">
          <div class="space-y-2">
            <label class="text-xs font-medium text-muted-foreground">Color</label>
            <div class="grid grid-cols-3 gap-2">
              <button
                v-for="color in colors"
                :key="color.name"
                @click="themeColor = color.class"
                :class="cn(
                  'flex items-center justify-start gap-2 px-3 py-2 text-xs font-medium rounded-md border-2 transition-all hover:bg-accent',
                  themeColor === color.class ? 'border-primary bg-accent' : 'border-transparent'
                )"
              >
                <span class="h-4 w-4 rounded-full shadow-sm" :class="color.activeColor"></span>
                {{ color.name }}
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-medium text-muted-foreground">Radius</label>
            <div class="grid grid-cols-5 gap-2">
              <button
                v-for="r in radii"
                :key="r"
                @click="radius = r"
                :class="cn(
                  'flex items-center justify-center p-2 text-xs font-medium rounded-md border-2 transition-all hover:bg-accent',
                  radius === r ? 'border-primary bg-accent' : 'border-transparent'
                )"
              >
                {{ r }}
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-medium text-muted-foreground">Mode</label>
            <div class="grid grid-cols-3 gap-2">
              <Button variant="outline" size="sm" @click="mode = 'light'" :class="{ 'border-primary': mode === 'light' }">
                <Sun class="mr-2 h-4 w-4" /> Light
              </Button>
              <Button variant="outline" size="sm" @click="mode = 'dark'" :class="{ 'border-primary': mode === 'dark' }">
                <Moon class="mr-2 h-4 w-4" /> Dark
              </Button>
              <Button variant="outline" size="sm" @click="mode = 'auto'" :class="{ 'border-primary': mode === 'auto' }">
                <Monitor class="mr-2 h-4 w-4" /> System
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>
