<script setup>
import { useI18n } from '@/composables/useI18n'
import profile from '@/data/profile.generated.json'

const { t } = useI18n()

const FOCUS_AREAS = ['Vue 3 & React', 'Node.js & TS', 'Postgres & Docker', 'REST APIs & Cloud']

const scrollToProjects = () => {
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    class="relative grid items-center gap-10 pt-28 pb-20 lg:min-h-[92vh] lg:grid-cols-12 lg:gap-8 lg:pb-28"
  >
    <div
      v-motion
      :initial="{ opacity: 0, x: -30 }"
      :enter="{
        opacity: 1,
        x: 0,
        transition: { delay: 100, duration: 700, ease: [0.16, 1, 0.3, 1] },
      }"
      class="relative z-10 lg:col-span-7"
    >
      <img
        src="/img/eu.jpg"
        alt="João Camilo Mallmann"
        width="360"
        height="360"
        class="mb-6 h-20 w-20 rounded-full object-cover lg:hidden"
      />

      <h1 class="font-display text-fg">
        <span class="mb-3 block text-lg font-medium text-dev md:text-2xl">HEY, I'M</span>
        <span
          class="block text-[clamp(3.75rem,18vw,8rem)] leading-[0.88] font-bold tracking-tight lg:text-[clamp(7rem,11vw,14rem)]"
        >
          {{ t('dev.heroName') }}
        </span>
      </h1>

      <p class="mt-6 font-display text-2xl font-medium text-fg md:text-4xl">
        {{ t('devProfile.role') }}
      </p>

      <p class="mt-4 max-w-prose text-base leading-relaxed text-pretty text-fg-muted md:text-xl">
        {{ t('devProfile.description') }}
      </p>

      <p class="mt-4 text-base text-fg md:text-lg">{{ FOCUS_AREAS.join(', ') }}</p>

      <div class="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          class="flex min-h-14 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dev bg-dev px-6 text-lg font-semibold whitespace-nowrap text-obsidian transition-colors duration-200 hover:bg-dev/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dev sm:flex-none"
          @click="scrollToProjects"
        >
          <i class="pi pi-folder text-xl" aria-hidden="true"></i>
          {{ t('dev.ctaProjects') }}
        </button>
        <a
          :href="profile.identity.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-100 px-6 text-lg font-semibold whitespace-nowrap text-fg transition-colors duration-200 hover:border-dev/50 hover:text-dev focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dev sm:flex-none"
        >
          <i class="pi pi-github text-xl" aria-hidden="true"></i>
          {{ t('dev.ctaGithub') }}
        </a>
      </div>
    </div>

    <!-- Retrato com os anéis: só no desktop -->
    <div class="relative hidden self-end lg:col-span-5 lg:block">
      <svg
        class="hero-rings absolute top-1/2 left-1/2 w-[135%] -translate-x-1/2 -translate-y-1/2 fill-none stroke-dev"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="48" stroke-width="0.25" stroke-dasharray="1 5" opacity="0.5" />
        <circle
          cx="50"
          cy="50"
          r="41"
          stroke-width="0.5"
          stroke-dasharray="14 6 3 6"
          opacity="0.6"
        />
        <circle cx="50" cy="50" r="34" stroke-width="0.25" stroke-dasharray="1 3" opacity="0.5" />
      </svg>
      <img
        v-motion
        src="/img/me.webp"
        alt="João Camilo Mallmann"
        width="1200"
        height="800"
        fetchpriority="high"
        class="hero-portrait relative h-[min(78vh,56rem)] w-full object-cover object-top select-none"
        :initial="{ opacity: 0 }"
        :enter="{ opacity: 1, transition: { delay: 250, duration: 800 } }"
      />
    </div>
  </section>
</template>

<style scoped>
.hero-portrait {
  filter: grayscale(1) contrast(1.25) brightness(1.2);
  mask-image:
    linear-gradient(to bottom, #000 70%, transparent 96%),
    linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
  mask-composite: intersect;
  mask-repeat: no-repeat;
  /* Evita uma linha de 1px que vaza na borda da máscara */
  clip-path: inset(0 0 4px);
}

.hero-rings circle {
  transform-origin: center;
  animation: ring-spin 60s linear infinite;
}

.hero-rings circle:nth-child(2) {
  animation-direction: reverse;
}

@keyframes ring-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-rings circle {
    animation: none;
  }
}
</style>
