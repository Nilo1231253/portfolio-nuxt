<script setup lang="ts">
import { ArrowUpRight, BriefcaseBusiness, CodeXml } from '@lucide/vue'
</script>

<template>
  <footer class="border-t border-base-300 bg-base-100">
    <div class="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
      <p class="text-center text-sm text-base-content/65 sm:text-left">
        © {{ new Date().getFullYear() }} Georcy Nilo Perez
        <span class="hidden sm:inline"> · Built with Nuxt</span>
      </p>
      <div class="flex items-center gap-2">
        <a
          href="https://github.com/Nilo1231253"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-ghost btn-sm"
          aria-label="GitHub profile"
        >
          <CodeXml :size="17" aria-hidden="true" />
          GitHub
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/georcy-nilo-perez-9540093b3"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-ghost btn-sm"
          aria-label="LinkedIn profile"
        >
          <BriefcaseBusiness :size="17" aria-hidden="true" />
          LinkedIn
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
</template>
