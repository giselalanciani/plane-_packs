import { motion } from 'motion/react';

import type { StudioHeroContent } from '../../types/planee-studio-landing.types';

interface StudioHeroProps {
  hero: StudioHeroContent;
}

/**
 * Hero fullscreen minimalista de Planee Studio.
 * Animaciones: fade-in con y:30 en stagger, orbs con scale+opacity pulse,
 * scroll indicator animado. Diseño mobile-first con tipografía fluida.
 * @param props Propiedades del hero.
 * @returns Sección de apertura fullscreen.
 */
export function StudioHero({ hero }: StudioHeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-start justify-center overflow-hidden bg-background px-5 pb-20 pt-24 sm:px-8 lg:px-12"
    >
      {/* Dot grid background */}
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Orbe 1 — scale + opacity pulse (spec: scale [1,1.2,1], opacity [0.07,0.1,0.07]) */}
      <motion.div
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-zinc-300 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.07, 0.1, 0.07],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        aria-hidden="true"
      />

      {/* Orbe 2 */}
      <motion.div
        className="pointer-events-none absolute -right-24 bottom-1/3 h-64 w-64 rounded-full bg-zinc-400 blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.07, 0.1, 0.07],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        aria-hidden="true"
      />

      {/* Contenido */}
      <div className="relative w-full max-w-4xl">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground"
        >
          {hero.eyebrow}
        </motion.p>

        {/* Brand — "Planeé" Inter black + "Studio" DM Serif italic */}
        <div className="mt-5" aria-label="Planeé Studio">
          <div className="overflow-hidden">
            <motion.span
              className="block font-body text-hero font-black text-foreground"
              style={{ lineHeight: 1 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              Planeé
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              className="block font-display text-hero italic font-normal leading-none text-muted-foreground"
              style={{ marginTop: '-0.06em' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              Studio
            </motion.span>
          </div>
        </div>

        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-sm text-body-fluid text-muted-foreground sm:max-w-md"
        >
          {hero.description}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <motion.a
            href={hero.primaryCtaHref}
            className="flex w-full items-center justify-center rounded-full bg-primary py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-80 sm:w-auto sm:px-10"
            whileTap={{ scale: 0.95 }}
          >
            {hero.primaryCtaLabel}
          </motion.a>
          <motion.a
            href={hero.secondaryCtaHref}
            className="flex w-full items-center justify-center rounded-full border border-studio-border py-4 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-foreground sm:w-auto sm:px-8"
            whileTap={{ scale: 0.95 }}
          >
            {hero.secondaryCtaLabel}
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
              <path
                d="M7 3v14M3 13l4 4 4-4"
                stroke="var(--muted-foreground)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
