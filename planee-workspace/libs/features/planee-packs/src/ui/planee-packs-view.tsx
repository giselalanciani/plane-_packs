import { memo, type ReactElement } from 'react';
import { motion } from 'motion/react';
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
import { AnimatedSection } from './animated-section';
import { cardReveal, fadeUp } from './animation-variants';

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
 * Resuelve la apariencia de cada card de ejemplo segun el tono visual del evento.
 * @param tone Variante cromatica definida en el contenido.
 * @returns Clases de fondo para la miniatura y el CTA secundario.
 */
function getExampleCardStyles(tone: 'gold' | 'violet' | 'sunset') {
  if (tone === 'gold') {
    return {
      preview:
        'bg-[linear-gradient(135deg,rgba(242,191,0,0.85),rgba(255,186,120,0.9),rgba(255,255,255,0.75))]',
      button: 'text-amber-700',
    };
  }

  if (tone === 'sunset') {
    return {
      preview:
        'bg-[linear-gradient(135deg,rgba(255,106,0,0.82),rgba(255,166,77,0.86),rgba(255,226,199,0.75))]',
      button: 'text-orange-600',
    };
  }

  return {
    preview:
      'bg-[linear-gradient(135deg,rgba(143,41,255,0.82),rgba(236,0,140,0.82),rgba(255,255,255,0.7))]',
    button: 'text-planee-violet',
  };
}

/**
 * Renderiza los items de la seccion diferencial con iconos semanticos.
 * @param item Texto del diferencial comercial.
 * @returns Fila visual con icono y descripcion.
 */
function DifferentialItem({ item }: { item: string }) {
  const iconMap: Record<string, ReactElement> = {
    'Diseño moderno y adaptable': <Palette className="h-7 w-7 text-planee-violet" />,
    'Experiencia optimizada para celular': (
      <Smartphone className="h-7 w-7 text-planee-violet" />
    ),
    'Organización de invitados simplificada': (
      <MessageSquare className="h-7 w-7 text-planee-violet" />
    ),
    'Imagen más profesional de tu evento': <Compass className="h-7 w-7 text-planee-violet" />,
  };

  return (
    <motion.li
      variants={cardReveal}
      whileHover="hover"
      whileTap="tap"
      className="rounded-[2rem] border border-planee-line bg-planee-card px-6 py-8 text-center shadow-card"
    >
      <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[1.8rem] bg-planee-base shadow-card">
        {iconMap[item] ?? <Globe className="h-7 w-7 text-planee-violet" />}
      </div>
      <p className="text-xl font-medium text-planee-text">{item}</p>
    </motion.li>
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
    <div className="snap-y snap-mandatory bg-planee-base text-planee-text motion-reduce:snap-none md:snap-proximity">
      <VisuallyHidden.Root>
        Landing de Planee Studio para packs de invitaciones digitales.
      </VisuallyHidden.Root>

      <AnimatedSection
        className="relative snap-start overflow-hidden bg-hero-gradient px-5 pb-14 pt-12 sm:px-8 sm:pt-16 md:min-h-[92svh] md:content-center"
        id="inicio"
      >
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -22, 0], x: [0, 10, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-14 top-14 h-40 w-40 rounded-full bg-planee-violet/15 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 18, 0], x: [0, -12, 0], scale: [1, 0.95, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-planee-magenta/15 blur-3xl"
        />
        <div className="mx-auto max-w-4xl rounded-[2.2rem] border border-planee-line bg-planee-white/70 px-5 py-8 shadow-card backdrop-blur sm:px-6 sm:py-10">
          <motion.p
            variants={fadeUp}
            className="mx-auto inline-flex items-center rounded-full border border-planee-violet/20 bg-planee-soft px-4 py-2 text-sm font-medium text-planee-violet"
          >
            {content.hero.badge}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-8 text-balance bg-cta-gradient bg-clip-text text-center font-display text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[1.08] tracking-[-0.05em] text-transparent sm:leading-[1.05]"
          >
            {content.hero.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-7 max-w-3xl text-center text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]"
          >
            {content.hero.subtitle}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <motion.a
              href="#ejemplos"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-cta-gradient px-8 py-4 text-center text-xl font-semibold text-planee-white shadow-glow transition hover:opacity-95 sm:text-2xl"
            >
              {content.hero.primaryCta}
            </motion.a>
            <motion.a
              href="#packs"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border-2 border-planee-violet px-8 py-4 text-center text-xl font-semibold text-planee-violet transition hover:bg-planee-violet hover:text-planee-white sm:text-2xl"
            >
              {content.hero.secondaryCta}
            </motion.a>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-lg text-planee-muted"
          >
            {content.hero.microcopy.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-planee-violet" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </AnimatedSection>

      <AnimatedSection className="snap-start px-5 py-16 sm:px-8 md:min-h-[88svh] md:content-center" id="incluye">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            variants={fadeUp}
            className="text-balance text-center font-display text-[clamp(2.5rem,9vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-planee-ink"
          >
            {content.includes.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-3xl text-center text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]"
          >
            {content.includes.description}
          </motion.p>

          <ul className="mt-12 grid gap-5">
            {content.includes.items.map((item, index) => (
              <motion.li
                key={item}
                variants={cardReveal}
                whileHover="hover"
                whileTap="tap"
                className="flex items-center gap-5 rounded-[1.9rem] border border-planee-line bg-planee-card px-6 py-6 shadow-card"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-planee-base shadow-card">
                  {includesIcons[index]}
                </div>
                <p className="text-xl font-medium text-planee-text sm:text-2xl">{item}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection className="snap-start px-5 py-16 sm:px-8 md:min-h-[88svh] md:content-center" id="packs">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            variants={fadeUp}
            className="text-center font-display text-[clamp(2.7rem,10vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.05em] text-planee-ink"
          >
            {content.packs.title}
          </motion.h2>

          <div className="mt-12 space-y-8">
            {content.packs.packs.map((pack) => {
              const styles = getPackStyles(pack);
              const isSelected = selectedPackId === pack.id;

              return (
                <motion.article
                  key={pack.id}
                  variants={cardReveal}
                  whileHover="hover"
                  whileTap="tap"
                  className={`relative rounded-[2rem] border px-6 py-8 shadow-card transition ${styles.card} ${
                    isSelected ? 'ring-2 ring-planee-violet/70' : ''
                  }`}
                >
                  {pack.isPopular ? (
                    <span className={`absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-base font-semibold ${styles.badge}`}>
                      Más popular
                    </span>
                  ) : null}

                  <h3 className="text-3xl font-display font-bold text-planee-ink sm:text-4xl">{pack.name}</h3>
                  <p className="mt-4 text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]">{pack.description}</p>

                  <ul className="mt-6 space-y-3">
                    {pack.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-lg text-planee-text sm:text-2xl">
                        <span className="mt-1.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta-gradient text-planee-white">
                          <Check className="h-4 w-4 shrink-0" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="#cta-final"
                    onClick={() => selectPack(pack.id)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className={`mt-8 block rounded-full px-6 py-4 text-center text-xl font-semibold transition sm:text-2xl ${styles.button}`}
                  >
                    {pack.ctaLabel}
                  </motion.a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="snap-start px-5 py-16 sm:px-8 md:min-h-[88svh] md:content-center" id="ejemplos">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-planee-line bg-planee-card px-6 py-10 shadow-card">
          <motion.h2
            variants={fadeUp}
            className="text-center font-display text-[clamp(2.5rem,9vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-planee-ink"
          >
            {content.examples.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-3xl text-center text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]"
          >
            {content.examples.description}
          </motion.p>

          <div className="mt-10 grid gap-5">
            {content.examples.cards.map((card) => {
              const styles = getExampleCardStyles(card.tone);

              return (
                <motion.article
                  key={card.title}
                  variants={cardReveal}
                  whileHover="hover"
                  whileTap="tap"
                  className="overflow-hidden rounded-[2rem] border border-planee-line bg-planee-white shadow-card"
                >
                  <div className={`relative h-52 overflow-hidden ${styles.preview}`}>
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: [0.58, 0.9, 0.58], scale: [1, 1.12, 1] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.45),transparent_24%),radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.3),transparent_26%)]"
                    />
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-x-0 bottom-0 mx-auto flex h-36 w-52 flex-col items-center justify-center rounded-t-[2rem] bg-planee-white/90 shadow-card backdrop-blur"
                    >
                      <div className="h-16 w-16 rounded-full bg-planee-soft" />
                      <div className="mt-5 h-3 w-28 rounded-full bg-planee-line" />
                      <div className="mt-3 h-3 w-20 rounded-full bg-planee-line" />
                      <div className="mt-5 rounded-full bg-cta-gradient px-6 py-2 text-base font-semibold text-planee-white">
                        Ver más
                      </div>
                    </motion.div>
                  </div>

                  <div className="space-y-4 px-6 py-6">
                    <h3 className="text-3xl font-display font-bold text-planee-ink">
                      {card.title}
                    </h3>
                    <p className="text-lg leading-[1.45] text-planee-muted">
                      {card.subtitle}
                    </p>
                    <motion.a
                      href="#inicio"
                      whileHover={{ x: 3 }}
                      whileTap={{ x: 1, scale: 0.985 }}
                      className={`inline-flex items-center gap-3 text-lg font-semibold transition hover:opacity-80 ${styles.button}`}
                    >
                      <span>{card.buttonLabel}</span>
                      <span aria-hidden="true">→</span>
                    </motion.a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="snap-start bg-planee-soft px-5 py-16 sm:px-8 md:min-h-[88svh] md:content-center" id="como-funciona">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            variants={fadeUp}
            className="text-center font-display text-[clamp(2.7rem,10vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.05em] text-planee-ink"
          >
            {content.steps.title}
          </motion.h2>

          <ol className="mt-12 grid gap-5">
            {content.steps.steps.map((step, index) => (
              <motion.li
                key={step.title}
                variants={cardReveal}
                whileHover="hover"
                whileTap="tap"
                className="rounded-[2rem] border border-planee-line bg-planee-white px-6 py-8 shadow-card"
              >
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cta-gradient text-3xl font-bold text-planee-white shadow-glow">
                  {index + 1}
                </div>
                <h3 className="text-3xl font-display font-bold leading-[1.1] tracking-[-0.04em] text-planee-ink sm:text-5xl">{step.title}</h3>
                <p className="mt-3 text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </AnimatedSection>

      <AnimatedSection className="snap-start px-5 py-16 sm:px-8 md:min-h-[88svh] md:content-center" id="diferencial">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            variants={fadeUp}
            className="text-center font-display text-[clamp(2.5rem,9vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-planee-ink"
          >
            {content.differential.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-3xl text-center text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]"
          >
            {content.differential.description}
          </motion.p>

          <ul className="mt-12 grid gap-5">
            {content.differential.items.map((item) => (
              <DifferentialItem key={item} item={item} />
            ))}
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection className="snap-start bg-planee-soft px-5 py-16 sm:px-8 md:min-h-[88svh] md:content-center" id="cta-final">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-planee-line bg-planee-white px-6 py-10 text-center shadow-card">
          <motion.h2
            variants={fadeUp}
            className="font-display text-[clamp(2rem,8vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.04em] text-planee-ink"
          >
            {content.finalCta.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg leading-[1.45] text-planee-muted sm:text-2xl sm:leading-[1.35]"
          >
            {content.finalCta.description}
          </motion.p>

          <motion.a
            href="#packs"
            variants={fadeUp}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-cta-gradient px-10 py-4 text-xl font-semibold text-planee-white shadow-glow transition hover:opacity-95 sm:text-2xl"
          >
            {content.finalCta.button}
          </motion.a>
        </div>
      </AnimatedSection>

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
