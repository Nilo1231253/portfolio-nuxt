<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  description?: string
  eyebrow?: string
  align?: 'left' | 'center'
}>(), {
  align: 'center',
})
</script>

<template>
  <div class="mb-8" :class="align === 'left' ? 'text-left' : 'text-center'">
    <p v-if="eyebrow" class="badge badge-primary badge-outline mb-3 gap-1.5 px-3 py-3">
      <span class="inline-block size-1.5 rounded-full bg-primary"></span>
      {{ eyebrow }}
    </p>
    <h1 class="font-display text-3xl font-bold tracking-tight sm:text-4xl">{{ title }}</h1>
    <p v-if="description" class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-base-content/65">
      {{ description }}
    </p>
  </div>
</template>
