<script setup lang="ts">
import { BadgeCheck, ExternalLink, Eye } from '@lucide/vue'

type Certificate = {
  name: string
  image: string
  url: string
}

const props = defineProps<{
  certificate: Certificate
}>()

const emit = defineEmits<{
  preview: [certificate: Certificate]
}>()
</script>

<template>
  <article class="card overflow-hidden border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <button
      type="button"
      class="group relative grid h-48 w-full place-items-center overflow-hidden bg-white p-3"
      :aria-label="`Preview ${certificate.name} certificate`"
      @click="emit('preview', certificate)"
    >
      <img
        :src="`/images/certifications/${certificate.image}`"
        :alt="certificate.name"
        loading="lazy"
        class="h-full w-full object-contain transition duration-300 group-hover:scale-105"
      >
      <span class="absolute bottom-3 right-3 rounded-full bg-neutral/85 p-2 text-neutral-content opacity-0 transition group-hover:opacity-100">
        <span class="sr-only">Preview certificate</span>
        <component :is="Eye" :size="17" aria-hidden="true" />
      </span>
    </button>
    <div class="card-body border-t border-base-200 p-4">
      <h2 class="card-title text-base">{{ certificate.name }}</h2>
      <a
        :href="certificate.url"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-outline btn-primary btn-sm mt-1"
      >
        <BadgeCheck :size="16" aria-hidden="true" />
        Verify certificate
        <ExternalLink :size="14" aria-hidden="true" />
      </a>
    </div>
  </article>
</template>
