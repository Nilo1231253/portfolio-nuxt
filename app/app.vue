<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'en' },
  title: 'Georcy Nilo Perez | Portfolio',
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap',
    },
  ],
})

useSeoMeta({
  ogSiteName: 'Georcy Nilo Perez | Portfolio',
  ogImage: '/images/profile.png',
  ogImageAlt: 'Georcy Nilo Perez',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
