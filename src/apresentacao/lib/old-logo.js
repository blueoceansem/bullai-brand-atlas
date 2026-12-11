// Símbolo antigo da Blue Ocean (até 2025), usado só na comparação antes × depois.
// É a arte original em PNG (Claude\Rebranding Blue\logo-antes.png), 439 × 233.
export const OLD_LOGO = { w: 439, h: 233 };

export function oldLogoSVG({ cls = '', label = '' } = {}) {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="${cls}" viewBox="0 0 ${OLD_LOGO.w} ${OLD_LOGO.h}" ${a11y} focusable="false"><image href="img/logo-antes.png" width="${OLD_LOGO.w}" height="${OLD_LOGO.h}"/></svg>`;
}
