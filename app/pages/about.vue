<script setup lang="ts">
import { Braces, Database, Network } from '@lucide/vue'

usePortfolioSeo(
  'About',
  'Learn about Georcy Nilo Perez, his programming foundations, networking interests, and goals in network administration.',
)

const focusAreas = [
  { title: 'Networking', description: 'Building practical networking and infrastructure fundamentals.', icon: Network },
  { title: 'Programming', description: 'Learning through C, Python, Java, SQL, MongoDB, and web technologies.', icon: Braces },
  { title: 'Data', description: 'Working with SQL and relational database concepts.', icon: Database },
]
</script>

<template>
  <div class="container mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
    <SectionHeading
      eyebrow="A little about me"
      title="Curious about how things connect."
      description="I’m developing the skills to build, support, and secure the systems people rely on."
    />

    <div class="grid items-start gap-6 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.5fr)]">
      <ProfileSidebar />

      <div class="space-y-6">
        <article class="card border border-base-300 bg-base-100 shadow-sm">
          <div class="card-body space-y-3">
            <h2 class="card-title font-display text-2xl">My story</h2>
            <p class="leading-relaxed text-base-content/70">
              I'm an aspiring network administrator and a hardworking team player with a solid foundation in programming
              and infrastructure basics. I have developed a versatile skill set that includes C, basic Python, Java,
              MongoDB, and SQL database management.
            </p>
            <p class="leading-relaxed text-base-content/70">
              My goal is to grow into network administration and infrastructure management, helping teams maintain
              secure, reliable connectivity. I’m committed to learning, collaborating, and contributing to thoughtful
              technical solutions.
            </p>
          </div>
        </article>

        <section aria-labelledby="focus-title">
          <h2 id="focus-title" class="mb-3 font-display text-xl font-bold">What I’m exploring</h2>
          <div class="grid gap-3 sm:grid-cols-3">
            <article
              v-for="area in focusAreas"
              :key="area.title"
              class="card border border-base-300 bg-base-100 shadow-sm"
            >
              <div class="card-body gap-2 p-4">
                <component :is="area.icon" class="text-primary" :size="22" aria-hidden="true" />
                <h3 class="font-semibold">{{ area.title }}</h3>
                <p class="text-sm leading-relaxed text-base-content/60">{{ area.description }}</p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
