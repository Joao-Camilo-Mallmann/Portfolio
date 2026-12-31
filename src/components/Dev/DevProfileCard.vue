<script setup>
import DevCertifications from '@/components/Dev/DevCertifications.vue'
import { useI18n } from '@/composables/useI18n'
import { aluraCertifications, allCertificationsUrl } from '@/data/certifications'
import profile from '@/data/profile.generated.json'
import { computed } from 'vue'

const { t, locale } = useI18n()

const currentDevProfile = computed(
  () => profile.devProfile[locale.value === 'en-us' ? 'en' : 'pt-BR'],
)
const courses = computed(() => currentDevProfile.value.courses)

// As três primeiras entregas ganham destaque; as demais ficam menores, em duas colunas
const HIGHLIGHTS = 3
const mainTasks = computed(() => currentDevProfile.value.jobTasks.slice(0, HIGHLIGHTS))
const otherTasks = computed(() => currentDevProfile.value.jobTasks.slice(HIGHLIGHTS))
</script>

<template>
  <div class="space-y-24 xl:space-y-32">
    <div>
      <h2
        id="about-heading"
        class="font-display text-4xl font-medium tracking-tight text-balance text-fg md:text-6xl"
      >
        {{ t('devProfile.experienceTitle') }}
      </h2>
      <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty text-fg-muted">
        {{ t('devProfile.currentlyStudying') }}
        <strong class="text-fg">{{ t('devProfile.engineeringDegree') }}</strong>
        {{ t('devProfile.graduatedAs') }}
        <strong class="text-fg">{{ t('devProfile.technicianDegree') }}</strong>
        {{ t('devProfile.technicianPeriod') }}
      </p>
    </div>

    <!-- Experiência Profissional -->
    <div class="grid gap-x-8 gap-y-10 lg:grid-cols-12">
      <div class="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <h3 class="mb-4 text-lg font-semibold text-dev">
          {{ t('devProfile.professionalExperience') }}
        </h3>
        <h4 class="font-display text-3xl font-medium tracking-tight text-balance text-fg">
          {{ t('devProfile.jobTitle') }}
        </h4>
        <p class="mt-2 text-lg text-fg">{{ t('devProfile.jobCompany') }}</p>
        <p class="text-lg text-fg-muted tabular-nums">{{ t('devProfile.jobPeriod') }}</p>
      </div>

      <div class="lg:col-span-8">
        <ul class="space-y-8">
          <li
            v-for="task in mainTasks"
            :key="task"
            class="max-w-4xl text-xl leading-relaxed text-pretty text-fg md:text-2xl md:leading-relaxed"
          >
            {{ task }}
          </li>
        </ul>
        <ul class="mt-12 grid gap-x-8 gap-y-6 md:grid-cols-2">
          <li
            v-for="task in otherTasks"
            :key="task"
            class="text-base leading-relaxed text-pretty text-fg-muted"
          >
            {{ task }}
          </li>
        </ul>
      </div>
    </div>

    <dev-certifications />

    <!-- Formação Complementar -->
    <div class="grid gap-x-8 gap-y-8 lg:grid-cols-12">
      <h3 class="text-lg font-semibold text-dev lg:col-span-4">
        {{ t('devProfile.additionalTraining') }}
      </h3>

      <div class="lg:col-span-8">
        <ul class="grid gap-8 md:grid-cols-2">
          <li v-for="course in courses" :key="course.id" class="flex items-start gap-4">
            <i :class="course.icon" class="mt-1 text-2xl text-dev" aria-hidden="true"></i>
            <div>
              <h4 class="text-xl font-semibold text-balance text-fg">{{ course.title }}</h4>
              <p class="mt-1 text-base text-fg-muted">{{ course.details }}</p>
            </div>
          </li>
        </ul>

        <details class="group/alura mt-10">
          <summary
            class="inline-flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-lg text-lg font-semibold text-fg transition-colors duration-200 select-none hover:text-dev focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dev [&::-webkit-details-marker]:hidden"
          >
            <span>
              {{ t('devCerts.aluraTitle') }}
              <span class="font-normal text-fg-muted">({{ aluraCertifications.length }})</span>
            </span>
            <i
              class="pi pi-chevron-down text-sm text-fg-muted transition-transform duration-200 group-open/alura:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            ></i>
          </summary>

          <ul class="mt-2">
            <li v-for="course in aluraCertifications" :key="course.url">
              <a
                :href="course.url"
                target="_blank"
                rel="noopener noreferrer"
                class="flex min-h-12 items-center gap-6 rounded-lg py-2 text-base text-fg-muted transition-colors duration-200 hover:text-dev focus-visible:outline-2 focus-visible:outline-dev"
              >
                <span class="w-16 shrink-0 tabular-nums">{{ course.date.replace('-', '.') }}</span>
                <span class="text-pretty">{{ course.title }}</span>
              </a>
            </li>
          </ul>
        </details>

        <a
          :href="allCertificationsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-surface-100 px-4 py-3 text-base font-semibold text-fg transition-colors duration-200 hover:border-dev/50 hover:text-dev focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dev"
        >
          <i class="pi pi-linkedin text-xl" aria-hidden="true"></i>
          {{ t('devCerts.seeAll') }}
        </a>
      </div>
    </div>
  </div>
</template>
