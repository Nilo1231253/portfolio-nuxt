<script setup lang="ts">
import { Award, CodeXml, House, Mail, Menu, UserRound } from '@lucide/vue'

const route = useRoute()
const mobileMenu = ref<HTMLDetailsElement | null>(null)

const navigation = [
  { label: 'Home', to: '/', icon: House },
  { label: 'About', to: '/about', icon: UserRound },
  { label: 'Tech Stack', to: '/techstack', icon: CodeXml },
  { label: 'Certifications', to: '/certifications', icon: Award },
  { label: 'Contact', to: '/contact', icon: Mail },
]

function closeMobileMenu() {
  if (mobileMenu.value) mobileMenu.value.open = false
}

watch(() => route.path, () => {
  closeMobileMenu()
})
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-base-300 bg-neutral text-neutral-content shadow-sm">
    <nav class="container mx-auto flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
      <div class="shrink-0">
        <NuxtLink to="/" class="btn btn-ghost gap-3 px-2 text-neutral-content hover:bg-neutral-focus">
          <span class="avatar placeholder">
            <span class="w-10 rounded-full bg-primary text-primary-content">
              <span class="font-display text-lg font-bold">G</span>
            </span>
          </span>
          <span class="font-display text-base font-bold sm:text-lg">Georcy Nilo Perez</span>
        </NuxtLink>
      </div>

      <div class="hidden lg:flex">
        <ul class="menu menu-horizontal flex-nowrap gap-1 px-0">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink
              :to="item.to"
              :class="{ active: route.path === item.to || (item.to === '/contact' && route.path === '/contact.html') }"
              :aria-current="route.path === item.to || (item.to === '/contact' && route.path === '/contact.html') ? 'page' : undefined"
            >
              <component :is="item.icon" :size="17" aria-hidden="true" />
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <details ref="mobileMenu" class="dropdown dropdown-end lg:hidden">
        <summary
          class="btn btn-ghost btn-circle list-none text-neutral-content"
          role="button"
          aria-label="Toggle navigation"
          aria-controls="mobileNavigation"
        >
          <Menu :size="21" aria-hidden="true" />
        </summary>
        <ul id="mobileNavigation" class="menu dropdown-content z-40 mt-2 w-56 rounded-box bg-base-100 p-2 text-base-content shadow-xl">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink :to="item.to" @click="closeMobileMenu">
              <component :is="item.icon" :size="17" aria-hidden="true" />
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </details>
    </nav>
  </header>
</template>
