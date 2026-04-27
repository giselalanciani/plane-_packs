import { memo, type ReactElement } from 'react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import {
  Check,
  Compass,
  Globe,
  MapPin,
  MessageSquare,
  Palette,
  PartyPopper,
  Smartphone,
} from 'lucide-react';

import {
  PackContent,
  PlaneePacksViewModel,
} from '../types/planee-packs.types';

export interface PlaneePacksViewProps {
  viewModel: PlaneePacksViewModel;
}

/**
 * Devuelve las clases de color para la tarjeta de cada pack segun su acento visual.
 * @param pack Pack comercial renderizado en la grilla.
 * @returns Clases Tailwind para fondo, borde y boton.
 */
function getPackStyles(pack: PackContent): {
  card: string;
  button: string;
  badge?: string;
} {
  if (pack.accent === 'gold') {
    return {
      card: 'bg-planee-gold/18 border-planee-gold/40',
      button: 'bg-planee-gold text-planee-ink hover:bg-planee-gold/90',
    };
  }

  if (pack.accent === 'warm') {
    return {
      card: 'bg-planee-card border-planee-peach/60',
      button: 'bg-warm-gradient text-planee-white hover:opacity-95',
      badge: 'bg-warm-gradient text-planee-white',
    };
  }

  return {
    card: 'bg-planee-cardStrong border-planee-violet/40',
    button: 'bg-cta-gradient text-planee-white hover:opacity-95',
  };
}

/**
 * Renderiza los items de la seccion diferencial con iconos semanticos.
 * @param item Texto del diferencial comercial.
 * @returns Fila visual con icono y descripcion.
 */
function DifferentialItem({ item }: { item: string }) {
  const iconMap: Record<string, ReactElement> = {
    'Diseno moderno y adaptable': <Palette className="h-7 w-7 text-planee-violet" />,
    'Experiencia optimizada para celular': (
      <Smartphone className="h-7 w-7 text-planee-violet" />
    ),
    'Organizacion de invitados simplificada': (
      <MessageSquare className="h-7 w-7 text-planee-violet" />
    ),
    'Imagen mas profesional de tu evento': <Compass className="h-7 w-7 text-planee-violet" />,
  };

  return (
    <li className="rounded-[2rem] border border-planee-line bg-planee-card px-6 py-8 text-center shadow-card animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[1.8rem] bg-planee-base shadow-card">
        {iconMap[item] ?? <Globe className="h-7 w-7 text-planee-violet" />}
      </div>
      <p className="text-xl font-medium text-planee-text">{item}</p>
    </li>
  );
}

/**
 * Vista presentacional de la landing de packs para eventos de Planee Studio.
 * @param props Datos prearmados para renderizar la experiencia completa.
 * @returns Landing mobile-first orientada a conversion.
 */
function PlaneePacksViewComponent({ viewModel }: PlaneePacksViewProps) {
  const { content, selectedPackId, selectPack } = viewModel;
  const includesIcons = [
    <PartyPopper key="party" className="h-7 w-7 text-planee-violet" aria-hidden="true" />,
    <MapPin key="map" className="h-7 w-7 text-planee-violet" aria-hidden="true" />,
    <MessageSquare key="msg" className="h-7 w-7 text-planee-violet" aria-hidden="true" />,
    <Smartphone key="phone" className="h-7 w-7 text-planee-violet" aria-hidden="true" />,
    <Globe key="globe" className="h-7 w-7 text-planee-violet" aria-hidden="true" />,
  ];

  return (
    <div className="bg-planee-base text-planee-text">
      <VisuallyHidden.Root>
        Landing de Planee Studio para packs de invitaciones digitales.
      </VisuallyHidden.Root>

      <section className="relative overflow-hidden bg-hero-gradient px-6 pb-14 pt-16 sm:px-8" id="inicio">
        <div className="mx-auto max-w-4xl rounded-[2.2rem] border border-planee-line bg-planee-white/70 px-6 py-10 shadow-card backdrop-blur">
          <p className="mx-auto inline-flex items-center rounded-full border border-planee-violet/20 bg-planee-soft px-4 py-2 text-sm font-medium text-planee-violet animate-in fade-in zoom-in-95 duration-700">
            {content.hero.badge}
          </p>

          <h1 className="mt-8 text-balance bg-cta-gradient bg-clip-text text-center font-display text-5xl font-bold leading-[1.12] text-transparent animate-in fade-in slide-in-from-bottom-6 duration-1000 md:text-7xl">
            {content.hero.title}
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-center text-2xl leading-[1.35] text-planee-muted animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {content.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 sm:flex-row sm:justify-center">
            <a
              href="#ejemplos"
              className="rounded-full bg-cta-gradient px-8 py-4 text-center text-2xl font-semibold text-planee-white shadow-glow transition hover:opacity-95"
            >
              {content.hero.primaryCta}
            </a>
            <a
              href="#packs"
              className="rounded-full border-2 border-planee-violet px-8 py-4 text-center text-2xl font-semibold text-planee-violet transition hover:bg-planee-violet hover:text-planee-white"
            >
              {content.hero.secondaryCta}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-lg text-planee-muted">
            {content.hero.microcopy.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-planee-violet" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8" id="incluye">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-balance text-center font-display text-5xl font-bold leading-[1.1] text-planee-ink animate-in fade-in slide-in-from-bottom-6 duration-700 sm:text-6xl">
            {content.includes.title}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-2xl leading-[1.35] text-planee-muted animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {content.includes.description}
          </p>

          <ul className="mt-12 grid gap-5">
            {content.includes.items.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-5 rounded-[1.9rem] border border-planee-line bg-planee-card px-6 py-6 shadow-card animate-in fade-in slide-in-from-bottom-6 duration-700"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-planee-base shadow-card">
                  {includesIcons[index]}
                </div>
                <p className="text-2xl font-medium text-planee-text">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8" id="packs">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-5xl font-bold leading-[1.1] text-planee-ink sm:text-6xl">
            {content.packs.title}
          </h2>

          <div className="mt-12 space-y-8">
            {content.packs.packs.map((pack) => {
              const styles = getPackStyles(pack);
              const isSelected = selectedPackId === pack.id;

              return (
                <article
                  key={pack.id}
                  className={`relative rounded-[2rem] border px-6 py-8 shadow-card transition animate-in fade-in slide-in-from-bottom-6 duration-700 ${styles.card} ${
                    isSelected ? 'ring-2 ring-planee-violet/70' : ''
                  }`}
                >
                  {pack.isPopular ? (
                    <span className={`absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-base font-semibold ${styles.badge}`}>
                      Mas popular
                    </span>
                  ) : null}

                  <h3 className="text-4xl font-display font-bold text-planee-ink">{pack.name}</h3>
                  <p className="mt-4 text-2xl leading-[1.35] text-planee-muted">{pack.description}</p>

                  <ul className="mt-6 space-y-3">
                    {pack.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-2xl text-planee-text">
                        <span className="mt-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-cta-gradient text-planee-white">
                          <Check className="h-4 w-4" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#cta-final"
                    onClick={() => selectPack(pack.id)}
                    className={`mt-8 block rounded-full px-6 py-4 text-center text-2xl font-semibold transition ${styles.button}`}
                  >
                    {pack.ctaLabel}
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8" id="ejemplos">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-planee-line bg-planee-card px-6 py-10 shadow-card">
          <h2 className="text-center font-display text-5xl font-bold text-planee-ink sm:text-6xl">
            {content.examples.title}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-2xl leading-[1.35] text-planee-muted">
            {content.examples.description}
          </p>

          <div className="mt-10 grid gap-4">
            {content.examples.buttons.map((buttonLabel, index) => (
              <a
                key={buttonLabel}
                href="#inicio"
                className="flex items-center justify-between rounded-[1.6rem] border border-planee-line bg-planee-white px-5 py-5 text-xl font-semibold text-planee-violet transition hover:border-planee-violet/50 hover:bg-planee-soft"
              >
                <span>{buttonLabel}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-planee-soft text-planee-violet">
                  {index + 1}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-planee-soft px-6 py-16 sm:px-8" id="como-funciona">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-5xl font-bold text-planee-ink sm:text-6xl">
            {content.steps.title}
          </h2>

          <ol className="mt-12 grid gap-5">
            {content.steps.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-[2rem] border border-planee-line bg-planee-white px-6 py-8 shadow-card animate-in fade-in slide-in-from-bottom-6 duration-700"
              >
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cta-gradient text-3xl font-bold text-planee-white shadow-glow">
                  {index + 1}
                </div>
                <h3 className="text-5xl font-display font-bold text-planee-ink">{step.title}</h3>
                <p className="mt-3 text-2xl leading-[1.35] text-planee-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8" id="diferencial">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-5xl font-bold text-planee-ink sm:text-6xl">
            {content.differential.title}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-2xl leading-[1.35] text-planee-muted">
            {content.differential.description}
          </p>

          <ul className="mt-12 grid gap-5">
            {content.differential.items.map((item) => (
              <DifferentialItem key={item} item={item} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-planee-soft px-6 py-16 sm:px-8" id="cta-final">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-planee-line bg-planee-white px-6 py-10 text-center shadow-card">
          <h2 className="font-display text-5xl font-bold text-planee-ink sm:text-6xl">
            {content.finalCta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-2xl leading-[1.35] text-planee-muted">
            {content.finalCta.description}
          </p>

          <a
            href="#packs"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-cta-gradient px-10 py-4 text-2xl font-semibold text-planee-white shadow-glow transition hover:opacity-95"
          >
            {content.finalCta.button}
          </a>
        </div>
      </section>

      <footer className="border-t border-planee-line bg-planee-white px-6 py-10 sm:px-8" id="contacto">
        <div className="mx-auto max-w-5xl space-y-6 text-center">
          <p className="text-xl font-medium text-planee-text">{content.footer.brandText}</p>

          <nav aria-label="Navegacion de pie de pagina">
            <ul className="flex flex-wrap items-center justify-center gap-6 text-lg font-medium text-planee-violet">
              <li>
                <a href="#ejemplos" className="transition hover:text-planee-magenta">
                  {content.footer.links[0]}
                </a>
              </li>
              <li>
                <a href="#packs" className="transition hover:text-planee-magenta">
                  {content.footer.links[1]}
                </a>
              </li>
              <li>
                <a href="mailto:hola@planeestudio.com" className="transition hover:text-planee-magenta">
                  {content.footer.links[2]}
                </a>
              </li>
            </ul>
          </nav>

          <p className="text-base text-planee-muted">{content.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}

export const PlaneePacksView = memo(PlaneePacksViewComponent);

export default PlaneePacksView;
