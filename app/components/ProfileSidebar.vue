<script setup lang="ts">
import { ShieldCheck } from '@lucide/vue'
</script>

<template>
  <aside class="card border border-base-300 bg-base-100 shadow-sm">
    <figure class="px-6 pt-6">
      <img
        src="/images/profile.png"
        alt="Georcy Nilo Perez"
        width="350"
        height="350"
        class="aspect-square w-full max-w-xs rounded-2xl object-cover"
      >
    </figure>
    <div class="card-body">
      <div class="badge badge-primary badge-outline gap-1.5">
        <ShieldCheck :size="14" aria-hidden="true" />
        Future network administrator
      </div>
      <p class="text-sm leading-relaxed text-base-content/65">
        A hardworking team player, fast learner, and technology enthusiast.
      </p>
    </div>
  </aside>
</template>
