// Versões reduzidas em public/img: <nome>-<largura>.webp (o original é <nome>.webp)
const WIDTHS = [320, 480, 720]

/**
 * Monta o srcset de uma imagem de public/img
 * @param {string} name nome do arquivo, sem extensão
 * @param {number} originalWidth largura real do arquivo original
 */
export const imageSrcset = (name, originalWidth) =>
  [
    ...WIDTHS.map((width) => `/img/${name}-${width}.webp ${width}w`),
    `/img/${name}.webp ${originalWidth}w`,
  ].join(', ')
