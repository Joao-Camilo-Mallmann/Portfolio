<script setup>
import NewTabHint from '@/components/NewTabHint.vue'
import BaseButton from '@/components/BaseButton.vue'
import DevCertifications from '@/components/Dev/DevCertifications.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { useI18n } from '@/composables/useI18n'
import { aluraCertifications, allCertificationsUrl } from '@/data/certifications'
import profile from '@/data/profile.generated.json'
import { computed } from 'vue'

const { t, locale } = useI18n()

const currentDevProfile = computed(
  () => profile.devProfile[locale.value === 'en-us' ? 'en' : 'pt-BR'],
)
const courses = computed(() => currentDevProfile.value.courses)

// Separa números e tecnologias do texto para dar peso a eles
const KEYWORDS =
  /(\d+%|Vue\.js 3|Vue\.js|Vue 3|TypeScript|WebSockets|Web Workers|Pusher|Pinia|Google Maps|Deck\.gl|Laravel|PHP 8|PHP|Clean Architecture|MySQL|\bSQL\b|Eloquent ORM|Node\.js|CI\/CD|GitLab|Cypress|Vitest|OpenAPI\/Swagger|Swagger|React|Claude Code|JSDoc)/

const tasks = computed(() =>
  currentDevProfile.value.jobTasks.map((text) => ({
    text,
    // Com split em grupo de captura, os índices ímpares são as palavras-chave
    parts: text.split(KEYWORDS),
  })),
)
</script>

<template>
  <div class="space-y-20 xl:space-y-32">
    <div class="mx-auto mb-12 max-w-6xl">
      <section-title id="about-heading">
        {{ t('devProfile.experienceTitle') }}
      </section-title>
      <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty text-fg-muted">
        {{ t('devProfile.currentlyStudying') }}
        <strong class="text-fg">{{ t('devProfile.engineeringDegree') }}</strong>
        {{ t('devProfile.graduatedAs') }}
        <strong class="text-fg">{{ t('devProfile.technicianDegree') }}</strong>
        {{ t('devProfile.technicianPeriod') }}
      </p>
    </div>

    <!-- Experiência Profissional: o cargo ocupa 40% e acompanha a leitura das entregas -->
    <div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5 lg:gap-14">
      <div
        class="rounded-2xl bg-primary p-7 text-obsidian lg:sticky lg:top-28 lg:col-span-2 lg:self-start"
      >
        <h3 class="text-base font-semibold">{{ t('devProfile.professionalExperience') }}</h3>
        <h4 class="mt-2 font-display text-3xl leading-tight font-bold tracking-tight text-balance">
          {{ t('devProfile.jobTitle') }}
        </h4>
        <p class="mt-6 text-lg font-semibold">{{ t('devProfile.jobCompany') }}</p>
        <p class="text-base tabular-nums">{{ t('devProfile.jobPeriod') }}</p>
      </div>

      <ul class="space-y-5 lg:col-span-3">
        <li
          v-for="task in tasks"
          :key="task.text"
          class="border-t border-white/20 pt-5 text-base leading-relaxed text-pretty text-fg/85 first:border-t-0 first:pt-0"
        >
          <template v-for="(part, i) in task.parts" :key="i"
            ><strong v-if="i % 2" class="font-bold text-fg">{{ part }}</strong
            ><template v-else>{{ part }}</template></template
          >
        </li>
      </ul>
    </div>

    <dev-certifications />

    <!-- Formação Complementar -->
    <div class="mx-auto max-w-3xl">
      <h3 class="text-center font-display text-3xl font-medium tracking-tight text-fg md:text-4xl">
        {{ t('devProfile.additionalTraining') }}
      </h3>

      <div class="mt-8">
        <ul class="grid gap-6">
          <li
            v-for="course in courses"
            :key="course.id"
            class="flex items-start gap-4 border-t border-white/20 pt-5"
          >
            <i :class="course.icon" class="mt-1 text-2xl text-primary" aria-hidden="true"></i>
            <div>
              <h4 class="text-xl font-semibold text-balance text-fg">{{ course.title }}</h4>
              <p class="mt-1 text-base text-fg-muted">{{ course.details }}</p>
            </div>
          </li>
        </ul>

        <details class="group/alura mt-10">
          <summary
            class="inline-flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-lg text-lg font-semibold text-fg transition-colors duration-200 select-none hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden"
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
                class="flex min-h-12 items-center gap-6 rounded-lg py-2 text-base text-fg-muted transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span class="w-16 shrink-0 tabular-nums">{{ course.date.replace('-', '.') }}</span>
                <span class="text-pretty">{{ course.title }}</span><new-tab-hint />
              </a>
            </li>
          </ul>
        </details>

        <base-button :href="allCertificationsUrl" icon="pi pi-linkedin" class="mt-6">{{
          t('devCerts.seeAll')
        }}</base-button>
      </div>
    </div>
  </div>
</template>
