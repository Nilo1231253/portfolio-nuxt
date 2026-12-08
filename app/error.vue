<script setup lang="ts">
import type { NuxtError } from '#app'
import { ArrowLeft, CircleAlert, House } from '@lucide/vue'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error.statusCode === 404)
const pageTitle = computed(() => isNotFound.value ? 'Page not found' : 'Something went wrong')
const pageMessage = computed(() => isNotFound.value
  ? 'The page you’re looking for isn’t here. It may have moved or the address might be mistyped.'
  : 'An unexpected error occurred. Please try again or return to the homepage.')

useHead({ title: `${pageTitle.value} | Georcy Nilo Perez` })
useSeoMeta({
  description: pageMessage.value,
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <main class="grid flex-1 place-items-center px-4 py-16">
      <section class="card w-full max-w-xl border border-base-300 bg-base-100 shadow-sm">
        <div class="card-body items-center text-center">
          <span class="rounded-2xl bg-primary/10 p-4 text-primary">
            <CircleAlert :size="34" aria-hidden="true" />
          </span>
          <p class="badge badge-primary badge-outline mt-3">Error {{ error.statusCode }}</p>
          <h1 class="font-display text-3xl font-bold">{{ pageTitle }}</h1>
          <p class="max-w-md leading-relaxed text-base-content/65">{{ pageMessage }}</p>
          <button class="btn btn-primary mt-3" type="button" @click="clearError({ redirect: '/' })">
            <House :size="17" aria-hidden="true" />
            Back to home
            <ArrowLeft :size="16" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
