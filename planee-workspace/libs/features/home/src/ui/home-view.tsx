import { memo } from 'react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

import { HomeViewModel } from '../types/home.types';

export interface HomeViewProps {
  viewModel: HomeViewModel;
}

/**
 * Renderiza la vista presentacional del menú digital sin lógica de negocio.
 * @param props Propiedades necesarias para mostrar el contenido.
 * @returns Componente visual de Home.
 */
function HomeViewComponent({ viewModel }: HomeViewProps) {
  const {
    content: { title, subtitle, categories },
    currentLanguage,
    availableLanguages,
    currentCategoryId,
    screenReaderDescription,
    onLanguageChange,
    onCategoryChange,
  } = viewModel;

  const navigationLabel =
    currentLanguage === 'es'
      ? 'Navegación por secciones del menú'
      : 'Menu section navigation';

  return (
    <section className="relative overflow-hidden bg-amber-50 text-stone-900">
      <VisuallyHidden.Root>{screenReaderDescription}</VisuallyHidden.Root>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,119,6,0.18),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(120,53,15,0.16),transparent_40%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100/70 via-amber-50 to-orange-100/60" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-900">
            {currentLanguage === 'es' ? 'Restaurante' : 'Restaurant'}
          </p>

          <div
            className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 p-1"
            role="group"
            aria-label="Selector de idioma / Language selector"
          >
            {availableLanguages.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => onLanguageChange(code)}
                aria-pressed={currentLanguage === code}
                className={[
                  'rounded-full px-3 py-1.5 text-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700',
                  currentLanguage === code
                    ? 'bg-amber-800 text-white shadow-sm'
                    : 'text-stone-700 hover:bg-amber-50',
                ].join(' ')}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        <div className="rounded-3xl border border-amber-200 bg-white/85 p-5 shadow-xl shadow-amber-900/10">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-2 text-base font-medium uppercase tracking-[0.16em] text-amber-900">
            {subtitle}
          </p>
          <p className="mt-4 text-sm text-stone-600">
            {currentLanguage === 'es'
              ? 'Explora secciones y elige tus platos.'
              : 'Browse sections and choose your dishes.'}
          </p>
        </div>

        <nav
          id="menu"
          aria-label={navigationLabel}
          className="sticky top-3 z-10 flex flex-wrap gap-2 rounded-2xl border border-amber-200 bg-amber-50/95 p-2 backdrop-blur"
        >
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => onCategoryChange(id)}
              aria-pressed={currentCategoryId === id}
              className={[
                'rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700',
                currentCategoryId === id
                  ? 'bg-amber-800 text-white'
                  : 'bg-white/90 text-stone-700 hover:bg-amber-100',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="space-y-5 pb-6">
          {categories.map((category) => (
            <section
              key={category.id}
              className="scroll-mt-24 space-y-3"
              aria-labelledby={`category-title-${category.id}`}
            >
              <div className="flex flex-col gap-1 rounded-2xl border border-amber-200 bg-white/80 p-4">
                <h2
                  id={`category-title-${category.id}`}
                  className="font-serif text-2xl font-semibold text-stone-950"
                >
                  {category.label}
                </h2>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {category.items.map((dish) => (
                  <article
                    key={dish.id}
                    className="group rounded-3xl border border-amber-200 bg-white/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-stone-950">{dish.name}</h3>
                        <p className="text-sm leading-6 text-stone-700">{dish.description}</p>
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-amber-100 px-2.5 py-1 text-sm font-semibold text-amber-900">
                        {dish.price}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export const HomeView = memo(HomeViewComponent);
