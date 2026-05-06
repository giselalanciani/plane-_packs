import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import type { StudioNavContent } from '../../types/planee-studio-landing.types';

interface StudioHeaderProps {
  nav: StudioNavContent;
}

/**
 * Cabecera fija de Planee Studio — blanca y minimalista.
 * Transparente al inicio, sólida con sombra sutil al hacer scroll.
 * Diseño mobile-first: hamburger en móvil, nav completa en desktop.
 * @param props Propiedades de navegación.
 * @returns Header fijo con transición scroll-aware.
 */
export function StudioHeader({ nav }: StudioHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-studio-border bg-background/95 backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Marca — tipografía mixta: sans bold + serif italic */}
        <a
          href="#inicio"
          className="flex items-baseline gap-1.5 text-foreground transition-opacity hover:opacity-60"
          aria-label="Planee Studio — inicio"
        >
          <span className="font-body text-sm font-black leading-none tracking-tighter">Planeé</span>
          <span className="font-display text-sm italic font-normal text-muted-foreground">Studio</span>
        </a>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {nav.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <a
          href={nav.ctaHref}
          className="hidden rounded-full bg-primary px-5 py-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-80 md:inline-flex"
        >
          {nav.ctaLabel}
        </a>

        {/* Hamburger mobile */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((p) => !p)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted md:hidden"
        >
          <motion.div
            className="flex flex-col gap-1.5"
            animate={mobileOpen ? 'open' : 'closed'}
          >
            <motion.span
              className="block h-px w-5 origin-center bg-current"
              variants={{ open: { rotate: 45, y: 4 }, closed: { rotate: 0, y: 0 } }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="block h-px w-5 origin-center bg-current"
              variants={{ open: { opacity: 0 }, closed: { opacity: 1 } }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="block h-px w-5 origin-center bg-current"
              variants={{ open: { rotate: -45, y: -4 }, closed: { rotate: 0, y: 0 } }}
              transition={{ duration: 0.25 }}
            />
          </motion.div>
        </button>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-studio-border bg-background"
          >
            <nav className="px-5 pb-7 pt-5" aria-label="Menú móvil">
              <ul className="space-y-4">
                {nav.items.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <a
                      href={item.href}
                      onClick={closeMobile}
                      className="block text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.a
                href={nav.ctaHref}
                onClick={closeMobile}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.24, duration: 0.35 }}
                className="mt-6 flex w-full items-center justify-center rounded-full bg-primary py-3.5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-80"
              >
                {nav.ctaLabel}
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
