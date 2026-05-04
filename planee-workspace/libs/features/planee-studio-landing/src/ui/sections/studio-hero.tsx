import type { StudioHeroContent } from '../../types/planee-studio-landing.types';

interface StudioHeroProps {
  hero: StudioHeroContent;
}

/**
 * Renderiza el hero principal de Planee Studio con CTA doble.
 * @param props Propiedades del hero.
 * @returns Seccion principal de apertura.
 */
export function StudioHero({ hero }: StudioHeroProps) {
  return (
    <section id="inicio" className="relative overflow-hidden px-6 pb-20 pt-20 sm:px-10 lg:px-14">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-studio-surface via-studio-ink to-studio-surface" />
      <div className="absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-studio-accent/15 blur-3xl" />
      <div className="absolute -right-20 bottom-8 -z-10 h-64 w-64 rounded-full bg-studio-accentSoft/20 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="animate-studio-fade-up">
          <p className="text-xs uppercase tracking-[0.28em] text-studio-accentSoft">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl leading-tight text-studio-mist sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-base text-studio-mist/80 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={hero.primaryCtaHref}
              className="inline-flex items-center justify-center rounded-xl bg-studio-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-studio-ink transition hover:bg-studio-accentSoft"
            >
              {hero.primaryCtaLabel}
            </a>
            <a
              href={hero.secondaryCtaHref}
              className="inline-flex items-center justify-center rounded-xl border border-studio-accent/40 bg-studio-mist/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-studio-mist transition hover:bg-studio-mist/10"
            >
              {hero.secondaryCtaLabel}
            </a>
          </div>
        </div>

        <div className="animate-studio-fade-up rounded-3xl border border-studio-accent/20 bg-studio-mist/5 p-4 shadow-2xl shadow-studio-ink/30">
          <img
            src={hero.previewImageSrc}
            alt={hero.previewImageAlt}
            className="h-auto w-full rounded-2xl object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
