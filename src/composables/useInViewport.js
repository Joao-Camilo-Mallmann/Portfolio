import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Informa se o elemento está na tela (ou perto dela), para pausar animações contínuas fora da vista.
 * Começa como `true` para o HTML pré-renderizado e o cliente coincidirem.
 *
 * @param {import('vue').Ref<HTMLElement|null>} elementRef - template ref do elemento observado
 * @param {string} [rootMargin='100px'] - folga em volta da tela
 */
export function useInViewport(elementRef, rootMargin = '100px') {
  const inViewport = ref(true)
  let observer = null

  onMounted(() => {
    if (!elementRef.value) return
    observer = new IntersectionObserver(
      (entries) => {
        inViewport.value = entries.at(-1).isIntersecting
      },
      { rootMargin },
    )
    observer.observe(elementRef.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return inViewport
}
