<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  name: string
  category: string
  description: string
  icon: Component
}>()
</script>

<template>
  <article class="card h-full border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
    <div class="card-body gap-3 p-5">
      <div class="flex items-start justify-between gap-3">
        <span class="rounded-xl bg-primary/10 p-3 text-primary">
          <component :is="icon" :size="23" aria-hidden="true" />
        </span>
        <span class="badge badge-ghost">{{ category }}</span>
      </div>
      <div>
        <h2 class="card-title text-base">{{ name }}</h2>
        <p class="mt-1 text-sm leading-relaxed text-base-content/65">{{ description }}</p>
      </div>
    </div>
  </article>
</template>
