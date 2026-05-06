import { motion } from 'motion/react';

import type { StudioEventsContent } from '../../types/planee-studio-landing.types';

interface StudioEventsProps {
  events: StudioEventsContent;
}

/**
 * Ícono de check circular usado en la lista de características confirmadas.
 * @returns SVG de palomita con círculo.
 */
function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="9" cy="9" r="8.5" stroke="currentColor" strokeOpacity="0.3" />
      <path
        d="M5.5 9L7.8 11.5L12.5 6.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Ícono de flecha diagonal para el CTA principal de la sección.
 * @returns SVG de flecha superior-derecha.
 */
function ArrowIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 11L11 2M11 2H4M11 2v7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Variantes de animación para los elementos del encabezado. */
const headerVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Variantes para los ítems de la lista de características con stagger. */
const featureItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

/**
 * Sección de Eventos / Invitaciones Digitales de Planeé Studio.
 * Se posiciona entre Servicios y Proyectos como una categoría propia de la marca.
 * Incluye encabezado con tipografía fluida, card principal con hover sutil,
 * lista de características con animación stagger y CTA primario + secundario.
 * @param props Propiedades de la sección de eventos.
 * @returns Sección de invitaciones digitales mobile-first con animaciones de entrada.
 */
export function StudioEvents({ events }: StudioEventsProps) {
  return (
    <section
      id="eventos"
      className="bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        {/* ── Encabezado de sección ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-muted">
            {events.eyebrow}
          </p>
          <h2 className="mt-4 text-h2 font-body font-black text-studio-ink">
            {events.title}
          </h2>
          <p className="mt-4 max-w-xl text-body-fluid text-studio-fog">
            {events.description}
          </p>
        </motion.div>

        {/* ── Card principal ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mt-10 cursor-default overflow-hidden rounded-3xl border border-studio-border bg-background transition-colors duration-500 hover:border-foreground"
        >
          {/* Gradiente sutil activado en hover */}
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-zinc-50/60 to-background opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />

          <div className="relative z-10 p-6 sm:p-8">
            {/* Eyebrow de la card */}
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-studio-muted">
              {events.card.eyebrow}
            </p>

            {/* Título de la card */}
            <h3 className="mt-3 text-h3 font-body font-bold tracking-tight text-studio-ink">
              {events.card.title}
            </h3>

            {/* Subtítulo */}
            <p className="mt-3 text-body-fluid text-studio-fog">
              {events.card.subtitle}
            </p>

            {/* Lista de características con guiones */}
            <ul className="mt-4 space-y-2">
              {events.card.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-body-fluid text-studio-fog"
                >
                  <span className="shrink-0 select-none" aria-hidden="true">–</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* Nota al pie */}
            <p className="mt-4 text-body-fluid text-studio-fog">
              {events.card.footnote}
            </p>

            {/* CTA primario con flecha animada */}
            <div className="mt-6">
              <a
                href={events.card.primaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 transition-opacity hover:opacity-70"
              >
                <span className="text-sm font-semibold text-foreground">
                  {events.card.primaryCta.label}
                </span>
                <motion.div
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground text-foreground"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowIcon />
                </motion.div>
              </a>
            </div>

            {/* Separador interno */}
            <div className="mt-8 h-px w-full bg-studio-border" />

            {/* Lista de características con checks */}
            <ul className="mt-6 space-y-4">
              {events.features.map((feature, i) => (
                <motion.li
                  key={feature.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={featureItemVariants}
                  className="flex items-center gap-3 text-body-fluid text-studio-ink"
                >
                  <CheckIcon />
                  {feature.label}
                </motion.li>
              ))}
            </ul>

            {/* Separador inferior */}
            <div className="mt-8 h-px w-full bg-studio-border" />

            {/* CTA secundario centrado */}
            <div className="mt-8 flex flex-col items-center gap-4">
              <p className="text-sm text-studio-fog">{events.secondaryCtaQuestion}</p>
              <motion.a
                href={events.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full max-w-xs items-center justify-center rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition-opacity hover:opacity-80 sm:w-auto"
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
              >
                {events.secondaryCta.label}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
