// Fotos dos dois lados da home (split do topo e CTA final usam as mesmas)
// Arquivos em public/img/home: <nome>-<largura>.avif e .webp
const createSplitImage = (name, widths, width, height) => {
  const srcset = (format) => widths.map((w) => `/img/home/${name}-${w}.${format} ${w}w`).join(', ')
  return {
    avif: srcset('avif'),
    webp: srcset('webp'),
    src: `/img/home/${name}-${widths.at(-1)}.webp`,
    width,
    height,
  }
}

export const splitImages = {
  dev: createSplitImage('porta-dev', [640, 828, 1200], 1200, 800),
  editor: createSplitImage('porta-editor', [640, 828, 1000], 1000, 1500),
}
