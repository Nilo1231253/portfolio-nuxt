<script setup lang="ts">
import { X } from '@lucide/vue'

usePortfolioSeo(
  'Certifications',
  'View Georcy Nilo Perez’s certificates in networking, programming, databases, and productivity software.',
)

const certifications = [
  { name: 'MS Word 2019', image: 'msword.png', url: 'https://www.certiport.com/portal/pages/credentialverification.aspx?certId=67890' },
  { name: 'MS PowerPoint', image: 'powerpoint.png', url: 'https://www.certiport.com/portal/pages/credentialverification.aspx?certId=12345' },
  { name: 'C Essentials 1', image: 'ccert.png', url: 'https://www.credly.com/badges/4672942f-0455-45e9-8615-e86af91198e0/public_url' },
  { name: 'Networking Basics', image: 'networking.png', url: 'https://www.credly.com/badges/068221e6-2d07-49b4-8735-63fcced14ea5/public_url' },
  { name: 'Python Essentials 1', image: 'python.png', url: 'https://www.credly.com/badges/f8eff5a8-09a7-4518-a608-2786466bef40/public_url' },
  { name: 'Software Engineer', image: 'secert.png', url: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=6067369659GN' },
  { name: 'Database Management', image: 'dbmscert.png', url: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=8903173363GN' },
]

const selectedCertification = ref<(typeof certifications)[number] | null>(null)
</script>

<template>
  <div class="container mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
    <SectionHeading
      eyebrow="Learning milestones"
      title="Certifications"
      description="A few milestones from my ongoing journey in technology."
    />

    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <CertificateCard
        v-for="certificate in certifications"
        :key="certificate.name"
        :certificate="certificate"
        @preview="selectedCertification = $event"
      />
    </div>

    <div
      v-if="selectedCertification"
      class="modal modal-open"
      role="dialog"
      aria-modal="true"
      :aria-label="selectedCertification.name"
      @click.self="selectedCertification = null"
      @keydown.esc.window="selectedCertification = null"
    >
      <div class="modal-box max-w-4xl p-4 sm:p-6">
        <div class="mb-4 flex items-center justify-between gap-4">
          <h2 class="font-display text-lg font-bold sm:text-xl">{{ selectedCertification.name }}</h2>
          <button
            type="button"
            class="btn btn-circle btn-ghost btn-sm"
            aria-label="Close preview"
            @click="selectedCertification = null"
          >
            <X :size="20" aria-hidden="true" />
          </button>
        </div>
        <img
          :src="`/images/certifications/${selectedCertification.image}`"
          :alt="selectedCertification.name"
          class="mx-auto max-h-[70vh] w-full rounded-lg object-contain"
        >
      </div>
      <button class="modal-backdrop" type="button" aria-label="Close preview" @click="selectedCertification = null">
        Close
      </button>
    </div>
  </div>
</template>
