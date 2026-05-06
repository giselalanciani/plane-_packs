/**
 * Lista estática de capacidades mostradas en el ticker marquee.
 * Puramente presentacional, sin dependencia del servicio.
 */
const CAPABILITIES = [
  'Diseño Web',
  'Desarrollo React',
  'SEO Técnico',
  'Landing Pages',
  'Identidad Digital',
  'Integración QR',
  'Performance',
  'TypeScript',
  'UX / UI',
  'Hosting & Deploy',
];

/**
 * Ticker horizontal infinito de capacidades de Planee Studio.
 * Usa animación CSS para máximo rendimiento sin JavaScript en el loop.
 * @returns Banda de capacidades con scroll automático.
 */
export function StudioMarquee() {
  /** Duplicamos para el loop visual sin cortes. */
  const items = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <div className="overflow-hidden border-y border-studio-accent/20 bg-studio-accent py-4">
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-studio-ink"
          >
            {item}
            <span className="text-studio-ink/40" aria-hidden="true">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
