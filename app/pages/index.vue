<script setup lang="ts">
import { ArrowRight, Award, Network, ShieldCheck } from '@lucide/vue'

usePortfolioSeo(
  'Portfolio',
  'Meet Georcy Nilo Perez, an aspiring network administrator interested in secure infrastructure, programming, and technology.',
)
</script>

<template>
  <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <section class="hero min-h-[calc(100vh-9rem)] py-12">
      <div class="hero-content flex-col gap-10 lg:flex-row-reverse lg:gap-16">
        <div class="shrink-0">
          <div class="avatar">
            <div class="w-56 rounded-full ring-4 ring-primary ring-offset-4 ring-offset-base-100 sm:w-72">
              <img src="/images/profile.png" alt="Portrait of Georcy Nilo Perez" width="350" height="350">
            </div>
          </div>
        </div>

        <div class="max-w-2xl text-center lg:text-left">
          <p class="badge badge-primary badge-outline mb-5 gap-2 px-4 py-4">
            <Network :size="16" aria-hidden="true" />
            Aspiring Network Administrator
          </p>
          <p class="mb-2 text-lg font-medium text-base-content/60">Hi, I'm</p>
          <h1 class="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Georcy Nilo Perez
          </h1>
          <p class="mt-5 max-w-xl text-lg leading-relaxed text-base-content/65">
            I’m building a foundation in networking, programming, and infrastructure—with a focus on making technology reliable and secure.
          </p>

          <div class="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <NuxtLink to="/about" class="btn btn-primary">
              More about me
              <ArrowRight :size="17" aria-hidden="true" />
            </NuxtLink>
            <NuxtLink to="/contact" class="btn btn-outline">
              <ShieldCheck :size="17" aria-hidden="true" />
              Get in touch
            </NuxtLink>
          </div>

          <div class="stats stats-vertical mt-9 w-full border border-base-300 bg-base-100 text-left shadow-sm sm:stats-horizontal">
            <div class="stat">
              <div class="stat-figure text-primary">
                <Award :size="25" aria-hidden="true" />
              </div>
              <div class="stat-title">Certificates</div>
              <div class="stat-value text-2xl">7</div>
            </div>
            <div class="stat">
              <div class="stat-figure text-primary">
                <Network :size="25" aria-hidden="true" />
              </div>
              <div class="stat-title">Focus</div>
              <div class="stat-value text-lg">Networking</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
