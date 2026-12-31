<script setup>
import { useI18n } from '@/composables/useI18n'
import profile from '@/data/profile.generated.json'
import { imageSrcset } from '@/data/responsiveImages'
import { computed } from 'vue'

const { t, locale } = useI18n()
const githubProfileUrl = profile.identity.links.github

const BUTTON_NEUTRAL = 'border-border bg-surface-100 text-fg hover:border-dev/50 hover:text-dev'

// Escala de 12 colunas: principal ocupa 6 e os demais 3
const LAYOUTS = {
  primary: {
    card: 'max-xl:order-first md:col-span-12 xl:col-span-6',
    media: 'rounded-2xl',
    title: 'text-2xl font-bold xl:text-3xl',
    primaryButton: 'border-dev bg-dev text-obsidian hover:bg-dev/85',
    text: 'text-base xl:text-lg',
    sizes: '(min-width: 1280px) 50vw, 100vw',
  },
  regular: {
    card: 'md:col-span-6 xl:col-span-3',
    media: 'rounded-xl',
    title: 'text-xl font-semibold',
    primaryButton: BUTTON_NEUTRAL,
    text: 'text-base',
    sizes: '(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw',
  },
}

// Cada linha tem um principal e dois menores; o principal muda de lugar a cada linha
const PRIMARY_POSITIONS = [0, 2, 1]

const arrangeProjects = (list) => {
  const isPrimary = (project) => project.featuredLevel === 'primary'
  const regular = list
    .filter((project) => !isPrimary(project))
    .map((project) => ({ project, layout: LAYOUTS.regular }))

  const rows = list.filter(isPrimary).flatMap((project, index) => {
    const row = regular.splice(0, 2)
    row.splice(PRIMARY_POSITIONS[index % 3], 0, { project, layout: LAYOUTS.primary })
    return row
  })

  return [...rows, ...regular]
}

const arranged = arrangeProjects(profile.projects)

// O convite do GitHub completa a última linha, seja qual for o número de projetos
const inviteClass = (() => {
  const primaries = arranged.filter(({ layout }) => layout === LAYOUTS.primary).length
  const regulars = arranged.length - primaries
  const used = (primaries * 2 + regulars) % 4
  return [
    regulars % 2 ? 'md:col-span-6' : 'md:col-span-12',
    ['xl:col-span-12', 'xl:col-span-9', 'xl:col-span-6', 'xl:col-span-3'][used],
  ]
})()

const projects = computed(() => {
  const currentLocale = locale.value === 'en-us' ? 'en' : 'pt-BR'

  return arranged.map(({ project, layout }) => ({
    ...project,
    layout,
    title: project.title[currentLocale] ?? project.title['pt-BR'],
    imageAlt: project.imageAlt[currentLocale] ?? project.imageAlt['pt-BR'],
    imageSrcset: project.image
      ? imageSrcset(project.image.split('/').pop().replace('.webp', ''), 1280)
      : undefined,
    description: project.description[currentLocale] ?? project.description['pt-BR'],
    // O card inteiro leva ao código; projeto sem repositório público fica sem link
    githubUrl: project.links.find((link) => link.labelKey === 'code')?.url,
    links: project.links.map((link) => ({
      ...link,
      label: t(`devProjects.${link.labelKey}`),
    })),
  }))
})
</script>

<template>
  <div class="mb-12 text-center">
    <h2
      id="projects-heading"
      v-motion
      :initial="{ opacity: 0, x: -40 }"
      :visible-once="{
        opacity: 1,
        x: 0,
        transition: { type: 'spring', stiffness: 150, damping: 15 },
      }"
      class="mb-3 flex items-center justify-center gap-3 bg-linear-to-r from-dev via-blue-400 to-blue-200 bg-clip-text text-3xl font-bold text-balance text-transparent"
    >
      <i class="pi pi-folder text-dev text-2xl"></i>
      {{ t('devProjects.mainTitle') }}
    </h2>
    <p
      v-motion
      :initial="{ opacity: 0, y: 12 }"
      :visible-once="{
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 150, damping: 15, delay: 100 },
      }"
      class="text-fg-muted text-lg text-pretty tracking-wide"
    >
      {{ t('devProjects.subtitle') }}
    </p>
  </div>

  <!-- Em tela pequena os principais vêm primeiro; no PC ficam maiores, entre os outros -->
  <div
    class="grid grid-flow-dense grid-cols-1 items-start gap-x-8 gap-y-14 md:grid-cols-12 xl:gap-y-20"
  >
    <article
      v-for="project in projects"
      :key="project.id"
      class="project-card group relative flex flex-col rounded-2xl"
      :class="project.layout.card"
    >
      <img
        v-if="project.image"
        :src="project.image"
        :srcset="project.imageSrcset"
        :sizes="project.layout.sizes"
        :alt="project.imageAlt"
        width="1280"
        height="720"
        class="mb-5 aspect-video w-full object-cover object-top outline-1 outline-white/10 transition-[outline-color] duration-200 group-has-[.project-card-link:hover]:outline-dev"
        :class="project.layout.media"
        loading="lazy"
      />

      <h3
        class="mb-2 text-balance text-fg transition-colors duration-200 group-has-[.project-card-link:hover]:text-dev"
        :class="project.layout.title"
      >
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card-link"
        >
          {{ project.title }}
        </a>
        <template v-else>{{ project.title }}</template>
      </h3>

      <!-- Problema, solução e como foi feito -->
      <p
        class="mb-4 max-w-prose leading-relaxed text-pretty text-fg-muted"
        :class="project.layout.text"
      >
        {{ project.description }}
      </p>

      <p class="text-sm leading-relaxed text-fg">
        <span class="sr-only">{{ t('devProjects.stack') }}:</span>
        {{ project.tags.map((tag) => tag.label).join(', ') }}
      </p>

      <div class="mt-5 flex min-h-12 flex-wrap items-center gap-3">
        <!-- z-20: cada botão fica acima do link do card e mantém o próprio destino -->
        <a
          v-for="link in project.links"
          :key="link.url"
          v-motion
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${link.label}: ${project.title}`"
          class="relative z-20 flex min-h-12 flex-1 items-center sm:flex-none justify-center gap-2 rounded-xl border px-4 py-3 text-base font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dev"
          :class="link.type === 'primary' ? project.layout.primaryButton : BUTTON_NEUTRAL"
          :tapped="{ scale: 0.96 }"
        >
          <i :class="link.icon" class="text-xl" aria-hidden="true"></i>
          {{ link.label }}
        </a>
        <span
          v-if="project.links.length === 0"
          class="flex items-center gap-2 text-sm text-fg-muted"
        >
          <i class="pi pi-lock" aria-hidden="true"></i>
          {{ t('devProjects.private') }}
        </span>
      </div>
    </article>

    <a
      :href="githubProfileUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="group flex flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-dev"
      :class="inviteClass"
    >
      <span
        class="mb-5 flex min-h-32 flex-1 items-center justify-center rounded-xl bg-dev/10 transition-colors duration-200 group-hover:bg-dev/20 md:aspect-video md:max-h-64 md:flex-none"
      >
        <i class="pi pi-github text-5xl text-dev" aria-hidden="true"></i>
      </span>
      <span class="mb-2 text-xl font-semibold text-balance text-fg group-hover:text-dev">
        {{ t('devProjects.moreProjectsCta') }}
      </span>
      <span class="max-w-prose text-base leading-relaxed text-pretty text-fg-muted">
        {{ t('devProjects.moreProjectsHint') }}
      </span>
    </a>
  </div>
</template>

<style scoped>
/* Estica a área de clique do título por todo o card */
.project-card-link::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 10;
}

.project-card-link:focus-visible {
  outline: none;
}

.project-card:has(.project-card-link:focus-visible) {
  outline: 2px solid var(--color-dev);
  outline-offset: 8px;
}
</style>
