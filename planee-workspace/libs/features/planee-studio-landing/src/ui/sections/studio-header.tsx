import { useState } from 'react';

import type { StudioNavContent } from '../../types/planee-studio-landing.types';

interface StudioHeaderProps {
  nav: StudioNavContent;
}

/**
 * Cabecera pegajosa de Planee Studio con navegacion responsive.
 * Incluye menu hamburguesa para movil controlado por estado local.
 * @param props Propiedades del header con contenido de navegacion.
 * @returns Cabecera fija con nav desktop y menu movil.
 */
export function StudioHeader({ nav }: StudioHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-studio-accent/10 bg-studio-ink/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
        {/* Marca */}
        <a
          href="#inicio"
          className="text-sm font-semibold uppercase tracking-[0.18em] text-studio-mist"
        >
          {nav.brand}
        </a>

        {/* Navegacion desktop */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {nav.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-sm text-studio-mist/70 transition hover:text-studio-mist"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <a
          href={nav.ctaHref}
          className="hidden rounded-xl bg-studio-accent px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-studio-ink transition hover:bg-studio-accentSoft md:inline-flex"
        >
          {nav.ctaLabel}
        </a>

        {/* Boton hamburguesa para movil */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-studio-mist transition hover:bg-studio-mist/10 md:hidden"
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4 4l12 12M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 5h14M3 10h14M3 15h14"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Menu movil desplegable */}
      {mobileOpen && (
        <nav
          className="border-t border-studio-accent/10 bg-studio-ink px-6 pb-6 pt-4 md:hidden"
          aria-label="Menú móvil"
        >
          <ul className="space-y-4">
            {nav.items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={closeMobile}
                  className="block text-base text-studio-mist/75 transition hover:text-studio-mist"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={nav.ctaHref}
            onClick={closeMobile}
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-studio-accent px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-studio-ink transition hover:bg-studio-accentSoft"
          >
            {nav.ctaLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
