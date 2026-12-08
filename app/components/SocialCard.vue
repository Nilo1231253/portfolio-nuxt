<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowUpRight } from '@lucide/vue'

defineProps<{
  label: string
  description: string
  href: string
  icon: Component
}>()
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
  >
    <div class="card-body items-center gap-3 text-center">
      <span class="rounded-2xl bg-primary/10 p-4 text-primary">
        <component :is="icon" :size="28" aria-hidden="true" />
      </span>
      <div>
        <h2 class="card-title justify-center text-lg">{{ label }}</h2>
        <p class="mt-1 text-sm text-base-content/60">{{ description }}</p>
      </div>
      <span class="btn btn-ghost btn-sm mt-1">
        Visit profile
        <ArrowUpRight :size="16" aria-hidden="true" />
      </span>
    </div>
  </a>
</template>
