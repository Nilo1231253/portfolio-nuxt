<script setup lang="ts">
import { BriefcaseBusiness, CodeXml } from '@lucide/vue'

definePageMeta({ alias: ['/contact.html'] })

usePortfolioSeo(
  'Contact',
  'Connect with Georcy Nilo Perez on GitHub and LinkedIn.',
)

const profiles = [
  {
    label: 'GitHub',
    description: 'See my projects and code.',
    href: 'https://github.com/Nilo1231253',
    icon: CodeXml,
  },
  {
    label: 'LinkedIn',
    description: 'Connect with me professionally.',
    href: 'https://www.linkedin.com/in/georcy-nilo-perez-9540093b3',
    icon: BriefcaseBusiness,
  },
]
</script>

<template>
  <div class="container mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
    <SectionHeading
      eyebrow="Let’s connect"
      title="Contact me"
      description="Feel free to reach out through any of these platforms!"
    />

    <div class="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2">
      <SocialCard
        v-for="profile in profiles"
        :key="profile.label"
        v-bind="profile"
      />
    </div>
  </div>
</template>
