<script setup>
import LocaleSwitcher from '@/components/LocaleSwitcher.vue'
import { useI18n } from '@/composables/useI18n'
import { onMounted, onUnmounted, ref } from 'vue'

const { t, localizedPath } = useI18n()

// Cores próprias de cada área: aqui dev e editor aparecem juntos, então não usam a primária
const NAV_ITEMS = [
  { path: '/', icon: 'pi pi-home', label: 'home', color: 'hover:text-white hover:bg-white/10' },
  {
    path: '/dev',
    icon: 'pi pi-code',
    label: 'dev',
    mobileLabel: 'developer',
    color: 'hover:text-dev hover:bg-dev/10 hover:shadow-dev/20',
  },
  {
    path: '/editor',
    icon: 'pi pi-video',
    label: 'editor',
    mobileLabel: 'videoEditor',
    color: 'hover:text-editor hover:bg-editor/10 hover:shadow-editor/20',
  },
]

const mobileMenuOpen = ref(false)
const isScrolled = ref(false)
const menuButton = ref(null)

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

// Esc fecha o menu e devolve o foco ao botão
function handleEscape() {
  if (!mobileMenuOpen.value) return
  closeMobileMenu()
  menuButton.value?.focus()
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    v-motion
    :initial="{ opacity: 0, y: -20 }"
    :enter="{
      opacity: 1,
      y: 0,
      transition: { type: 'keyframes', ease: [0.16, 1, 0.3, 1], duration: 800 },
    }"
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
      isScrolled || mobileMenuOpen
        ? 'bg-obsidian/80 backdrop-blur-md border-b border-white/10 py-2'
        : 'bg-transparent border-b border-transparent py-4',
    ]"
    @keydown.esc="handleEscape"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-6">
      <div class="flex items-center justify-between">
        <!-- Logo/Nome com foto -->
        <router-link
          :to="localizedPath('/')"
          class="flex min-h-10 items-center gap-2 md:gap-3 group"
        >
          <img
            v-motion
            src="/img/eu-120.webp"
            alt=""
            :hovered="{ scale: 1.03, transition: { type: 'spring', stiffness: 300, damping: 20 } }"
            :tapped="{ scale: 0.97 }"
            class="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover ring-1 ring-white/20 transition-colors duration-300"
          />
          <span
            class="text-white font-semibold text-base md:text-lg group-hover:text-primary transition-colors duration-300"
          >
            João Camilo
          </span>
        </router-link>

        <div class="flex items-center gap-2 md:gap-4">
          <!-- Navegação Desktop -->
          <nav :aria-label="t('a11y.mainNav')" class="hidden md:flex items-center gap-4">
            <router-link
              v-for="item in NAV_ITEMS"
              :key="item.path"
              v-motion
              :to="localizedPath(item.path)"
              :hovered="{
                scale: 1.03,
                y: -2,
                transition: { type: 'spring', stiffness: 300, damping: 20 },
              }"
              :tapped="{ scale: 0.97 }"
              class="text-gray-300 aria-[current=page]:text-primary transition duration-300 px-3 py-2 min-h-10 rounded-lg hover:shadow-lg flex items-center gap-2 group"
              :class="item.color"
            >
              <i
                :class="item.icon"
                class="text-sm transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              ></i>
              <span>{{ t(`header.${item.label}`) }}</span>
            </router-link>
          </nav>

          <locale-switcher />

          <!-- Menu Mobile Button -->
          <button
            ref="menuButton"
            v-motion
            type="button"
            :hovered="{ scale: 1.05 }"
            :tapped="{ scale: 0.95 }"
            class="md:hidden text-gray-300 hover:text-white min-w-10 min-h-10 flex items-center justify-center rounded-lg transition duration-300"
            :aria-label="t(mobileMenuOpen ? 'a11y.closeMenu' : 'header.menu')"
            aria-controls="menu-mobile"
            :aria-expanded="mobileMenuOpen"
            @click="toggleMobileMenu"
          >
            <i class="pi pi-bars text-lg" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <!-- Menu Mobile -->
      <transition
        enter-active-class="transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div
          v-show="mobileMenuOpen"
          id="menu-mobile"
          class="md:hidden mt-4 pb-4 border-t border-white/10 pt-4"
        >
          <nav :aria-label="t('a11y.mainNav')" class="flex flex-col gap-2">
            <router-link
              v-for="item in NAV_ITEMS"
              :key="item.path"
              v-motion
              :to="localizedPath(item.path)"
              :hovered="{ x: 8 }"
              :tapped="{ scale: 0.98 }"
              class="text-gray-300 aria-[current=page]:text-primary transition duration-300 px-3 py-3 rounded-lg hover:shadow-md flex items-center gap-3 group"
              :class="item.color"
              @click="closeMobileMenu"
            >
              <i
                :class="item.icon"
                class="text-base transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              ></i>
              <span>{{ t(`header.${item.mobileLabel ?? item.label}`) }}</span>
            </router-link>
          </nav>
        </div>
      </transition>
    </div>
  </header>
</template>
