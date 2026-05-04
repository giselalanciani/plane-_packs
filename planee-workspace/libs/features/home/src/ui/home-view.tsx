import { memo, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

import { HomeViewModel, MenuDish, MenuDishTone } from '../types/home.types';
import { DISH_IMAGES } from './dish-images';
import { HERO_BACKGROUND_IMAGE } from './hero-background';
import { fadeUp, fadeIn, staggerContainer } from './animation-variants';
import { AnimatedSection } from './animated-section';
import { Icon } from './icon-map';
import { LuChevronDown } from 'react-icons/lu';
import { TbDiamond } from 'react-icons/tb';

export interface HomeViewProps {
  viewModel: HomeViewModel;
}

/**
 * Resuelve la paleta decorativa de cada tarjeta a partir del tono semántico del plato.
 * @param tone Tono configurado desde la capa de datos.
 * @returns Clases Tailwind para ilustrar la cabecera visual de la tarjeta.
 */
function getDishToneClassNames(tone: MenuDishTone): string {
  switch (tone) {
    case 'garden':
      return 'bg-gradient-to-br from-emerald-950 via-lime-900/50 to-brand-surface';
    case 'sunset':
      return 'bg-gradient-to-br from-amber-800 via-orange-900/70 to-brand-surface';
    case 'ocean':
      return 'bg-gradient-to-br from-sky-950 via-cyan-900/60 to-brand-surface';
    case 'berry':
      return 'bg-gradient-to-br from-fuchsia-950 via-rose-900/70 to-brand-surface';
    case 'cocoa':
      return 'bg-gradient-to-br from-stone-950 via-amber-950/80 to-brand-surface';
    case 'earth':
    default:
      return 'bg-gradient-to-br from-brand-panelSoft via-amber-900/40 to-brand-surface';
  }
}

/**
 * Obtiene la etiqueta accesible de la navegación por categorías.
 * @param currentLanguage Idioma activo de la experiencia.
 * @returns Texto para lectores de pantalla.
 */
function getNavigationLabel(currentLanguage: 'es' | 'en'): string {
  return currentLanguage === 'es'
    ? 'Navegación por categorías del menú'
    : 'Menu category navigation';
}

// ─── MenuCard ────────────────────────────────────────────────────────────────

/**
 * Variante de la card: entrada tipo fadeUp + estado hover para la sombra.
 * Los estados hidden/visible siguen exactamente el patrón fadeUp del spec.
 * El boxShadow en "visible" define el valor de reposo para una transición suave al salir del hover.
 */
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  hover: {
    boxShadow: '0 20px 60px rgba(212,175,55,0.18)',
    transition: { duration: 0.3 },
  },
} as unknown as Variants;

/**
 * Variante de la imagen: zoom suave al recibir el estado "hover" propagado desde el card padre.
 * Al salir del hover vuelve a scale 1.
 */
const cardImageVariants = {
  hidden: { scale: 1 },
  visible: { scale: 1 },
  hover: { scale: 1.07, transition: { duration: 0.5, ease: 'easeOut' } },
} as unknown as Variants;

/**
 * Variante del borde dorado: invisible en reposo, aparece al recibir el estado "hover" propagado.
 * Se necesitan los estados hidden/visible para que Motion lo gestione correctamente en el ciclo de vida.
 */
const cardBorderVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 0 },
  hover: { opacity: 0.4, transition: { duration: 0.3 } },
} as unknown as Variants;

interface MenuCardProps {
  dish: MenuDish;
}

/**
 * Tarjeta de plato con animaciones de entrada (fadeUp) e interacciones hover:
 * sombra dorada, zoom de imagen y borde animado.
 * @param props Plato a renderizar.
 * @returns Tarjeta animada del plato.
 */
function MenuCard({ dish }: MenuCardProps) {
  const [isTouchActive, setIsTouchActive] = useState(false);

  /**
   * Activa estado hover en dispositivos táctiles desde cualquier punto del card.
   * @param event Evento de puntero del contenedor.
   */
  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') {
      setIsTouchActive(true);
    }
  };

  /**
   * Restablece el estado táctil para volver al estado visual base.
   * @param event Evento de puntero del contenedor.
   */
  const handlePointerRelease = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') {
      setIsTouchActive(false);
    }
  };

  return (
    <motion.article
      variants={cardVariants}
      animate={isTouchActive ? 'hover' : undefined}
      whileHover="hover"
      whileTap="hover"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerRelease}
      onPointerCancel={handlePointerRelease}
      className="touch-manipulation overflow-hidden rounded-[1.75rem] border border-brand-gold/15 bg-black/30"
    >
      <div className={`relative h-52 overflow-hidden ${getDishToneClassNames(dish.tone)}`}>
        {DISH_IMAGES[dish.id] && (
          <motion.img
            src={DISH_IMAGES[dish.id]}
            alt={dish.name}
            className="absolute inset-0 h-full w-full object-cover"
            variants={cardImageVariants}
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.55))]" />

        {/* Borde dorado animado — se activa por propagación desde el article padre */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] border-2 border-brand-gold"
          variants={cardBorderVariants}
        />

        {/* Badge — anima al montar */}
        <motion.span
          className="absolute right-4 top-4 rounded-full bg-brand-gold px-3 py-1 text-xs font-semibold text-brand-ink"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
        >
          {dish.badge}
        </motion.span>

        <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-stone-50">
          {dish.visualHint}
        </span>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold text-brand-mist">{dish.name}</h3>
          <span className="whitespace-nowrap rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-sm font-semibold text-brand-gold">
            {dish.price}
          </span>
        </div>
        <p className="text-base leading-7 text-brand-sand">{dish.description}</p>
      </div>
    </motion.article>
  );
}

// ─── DrinkRow ─────────────────────────────────────────────────────────────────

/**
 * Fila de bebida para el listado sin imagen.
 * @param props Plato a renderizar como fila de bebida.
 * @returns Fila animada con nombre y precio de la bebida.
 */
function DrinkRow({ dish }: MenuCardProps) {
  return (
    <motion.li
      variants={fadeUp}
      className="flex items-center justify-between gap-4 border-b border-brand-line/40 py-4 last:border-0"
    >
      <div className="flex items-center gap-3">
        <span className="text-brand-gold/60 text-base" aria-hidden="true"><TbDiamond /></span>
        <span className="text-base text-brand-mist">{dish.name}</span>
      </div>
      <span className="whitespace-nowrap rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-sm font-semibold text-brand-gold">
        {dish.price}
      </span>
    </motion.li>
  );
}

/**
 * Renderiza la vista presentacional del menú digital sin lógica de negocio.
 * @param props Propiedades necesarias para mostrar el contenido.
 * @returns Componente visual de Home.
 */
function HomeViewComponent({ viewModel }: HomeViewProps) {
  const {
    content,
    currentLanguage,
    availableLanguages,
    currentCategoryId,
    activeCategory,
    screenReaderDescription,
    onLanguageChange,
    onCategoryChange,
  } = viewModel;

  const navigationLabel = getNavigationLabel(currentLanguage);

  return (
    <section className="relative overflow-hidden bg-brand-ink text-brand-mist">
      <VisuallyHidden.Root>{screenReaderDescription}</VisuallyHidden.Root>

      {/* Anillos decorativos con rotación infinita */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-1/2 top-[-16rem] h-[28rem] w-[72rem] -translate-x-1/2 rounded-[50%] border border-brand-gold/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute left-1/2 top-[9rem] h-[46rem] w-[62rem] -translate-x-1/2 rounded-[50%] border border-brand-gold/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute left-1/2 top-[38rem] h-[40rem] w-[54rem] -translate-x-1/2 rounded-[50%] border border-brand-gold/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,161,30,0.14),transparent_0,transparent_52%),linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.88))]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── HERO ────────────────────────────────────────────── */}
        <header className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden rounded-[2rem] border border-brand-gold/15 py-6 shadow-glow sm:py-8">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <img
              src={HERO_BACKGROUND_IMAGE}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-[center_24%] opacity-80 blur-[3px]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,16,19,0.28),rgba(11,16,19,0.7)_42%,rgba(11,16,19,0.94))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,161,30,0.18),transparent_0,transparent_52%)]" />
          </div>

          {/* NAV */}
          <div className="flex items-center justify-end gap-4 px-4 sm:px-6">

            {/* Toggle de idioma */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="inline-flex items-center gap-1 rounded-full border border-brand-gold/30 bg-black/30 p-1 text-brand-sand backdrop-blur"
              role="group"
              aria-label="Selector de idioma / Language selector"
            >
              {availableLanguages.map(({ code, label, ariaLabel }) => (
                <motion.button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  aria-label={ariaLabel}
                  aria-pressed={currentLanguage === code}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className={[
                    'rounded-full px-3 py-1.5 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                    currentLanguage === code
                      ? 'bg-brand-gold text-brand-ink'
                      : 'text-brand-sand hover:text-brand-goldSoft',
                  ].join(' ')}
                >
                  {label}
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* Contenido central del HERO */}
          <div className="flex flex-1 flex-col items-center justify-center px-4 text-center sm:px-6">
            <motion.p
              className="mt-10 text-sm uppercase tracking-[0.44em] text-brand-sand"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
            >
              {content.restaurantName}
            </motion.p>

            {/* Título principal */}
            <motion.h1
              className="mt-6 text-balance font-display text-5xl font-semibold text-brand-mist sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
            >
              {content.hero.titleLead}{' '}
              <em className="font-display font-normal italic text-brand-goldSoft">
                {content.hero.titleAccent}
              </em>
            </motion.h1>

            {/* Subtítulo italic */}
            <motion.p
              className="mt-4 max-w-3xl text-balance text-lg italic text-brand-sand sm:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
            >
              {content.hero.description}
            </motion.p>

            {/* Botones de categoría */}
            <motion.div
              className="mt-10 flex flex-wrap justify-center gap-4 text-sm uppercase tracking-[0.32em] text-brand-sand"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.75, ease: 'easeOut' }}
            >
              {content.categories.map(({ id, label }) => (
                <a
                  key={id}
                  href="#menu"
                  onClick={() => onCategoryChange(id)}
                  className="transition-colors duration-300 hover:text-brand-gold"
                >
                  {label}
                </a>
              ))}
            </motion.div>

            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
              <a
                href="#menu"
                className="rounded-full border border-brand-gold/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-brand-gold transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-ink"
              >
                {content.hero.menuCtaLabel}
              </a>
              <a
                href="#reservas"
                className="rounded-full border border-brand-line px-6 py-3 text-sm font-semibold uppercase tracking-[0.32em] text-brand-sand transition-all duration-300 hover:border-brand-gold/50 hover:text-brand-goldSoft"
              >
                {content.hero.bookingCtaLabel}
              </a>
            </div>
          </div>

          {/* Flecha "Ver carta" con bounce infinito */}
          <div className="flex flex-col items-center gap-2 px-4 pb-6 text-brand-gold/80 sm:px-6">
            <motion.span
              className="text-xs font-semibold uppercase tracking-[0.36em] text-brand-sand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              {content.hero.menuCtaLabel}
            </motion.span>
            <motion.div
              aria-hidden="true"
              className="text-3xl leading-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 8, 0] }}
              transition={{
                opacity: { delay: 1.2, duration: 0.5 },
                y: { delay: 1.2, duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <LuChevronDown />
            </motion.div>
          </div>
        </header>

        {/* ── INTRO / PROPUESTA ────────────────────────────────── */}
        <AnimatedSection className="pb-12 text-center" aria-labelledby="proposal-title">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-4 text-brand-gold/70">
              <span className="h-px flex-1 bg-brand-gold/20" />
              <TbDiamond className="text-2xl" />
              <span className="h-px flex-1 bg-brand-gold/20" />
            </div>
            <motion.p
              className="mt-8 text-sm font-semibold uppercase tracking-[0.44em] text-brand-gold"
              variants={fadeUp}
            >
              {content.intro.eyebrow}
            </motion.p>
            <motion.h2
              id="proposal-title"
              className="mt-4 text-4xl font-semibold sm:text-5xl"
              variants={fadeUp}
            >
              {content.intro.titleLead}{' '}
              <span className="italic text-brand-mist/95">{content.intro.titleAccent}</span>
            </motion.h2>
            <motion.p
              className="mt-4 text-balance text-lg italic leading-8 text-brand-sand sm:text-xl"
              variants={fadeUp}
            >
              {content.intro.description}
            </motion.p>
          </div>
        </AnimatedSection>

        {/* ── SECCIÓN MENÚ ─────────────────────────────────────── */}
        <section id="menu" className="pb-14" aria-labelledby="menu-title">
          {/* Tabs de categoría */}
          <AnimatedSection>
            <div className="rounded-[2rem] border border-brand-gold/20 bg-brand-surface/80 p-3 shadow-glow backdrop-blur">
              <nav aria-label={navigationLabel} className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {content.categories.map(({ id, label, icon }) => (
                  <motion.button
                    key={id}
                    type="button"
                    onClick={() => onCategoryChange(id)}
                    aria-pressed={currentCategoryId === id}
                    variants={fadeIn}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={[
                      'rounded-full border px-4 py-3 text-base font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                      currentCategoryId === id
                        ? 'border-brand-gold bg-brand-gold text-brand-ink'
                        : 'border-brand-line bg-transparent text-brand-sand hover:border-brand-gold/40 hover:text-brand-goldSoft',
                    ].join(' ')}
                  >
                    <Icon iconKey={icon} className="mr-2 inline-flex" />
                    {label}
                  </motion.button>
                ))}
              </nav>
            </div>
          </AnimatedSection>

          {/* Encabezado de categoría activa */}
          <AnimatedSection className="mt-6 rounded-[2rem] border border-brand-gold/15 bg-brand-panel/85 p-4 shadow-glow sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <motion.p
                  className="text-xs font-semibold uppercase tracking-[0.36em] text-brand-gold"
                  variants={fadeUp}
                >
                  <Icon iconKey={activeCategory.icon} className="mr-1 inline-flex" /> Selección actual
                </motion.p>
                <motion.h2
                  id="menu-title"
                  className="mt-2 text-3xl font-semibold text-brand-mist sm:text-4xl"
                  variants={fadeUp}
                >
                  {activeCategory.label}
                </motion.h2>
              </div>
              <motion.p
                className="max-w-2xl text-sm leading-7 text-brand-sand sm:text-right"
                variants={fadeUp}
              >
                {activeCategory.description}
              </motion.p>
            </div>

            {/* Grid de cards o listado de bebidas — re-anima al cambiar categoría o idioma */}
            {currentCategoryId === 'drinks' ? (
              <motion.div
                key={`${currentCategoryId}-${currentLanguage}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {activeCategory.subcategories?.map((sub) => (
                  <div key={sub.id} className="mt-8 first:mt-6">
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.36em] text-brand-gold/70">
                      {sub.label}
                    </h3>
                    <ul className="divide-y divide-brand-line/30 rounded-2xl border border-brand-gold/10 bg-black/20 px-4">
                      {sub.items.map((dish) => (
                        <DrinkRow key={dish.id} dish={dish} />
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`${currentCategoryId}-${currentLanguage}`}
                className="mt-6 grid gap-5 lg:grid-cols-2"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {activeCategory.items.map((dish) => (
                  <MenuCard key={dish.id} dish={dish} />
                ))}
              </motion.div>
            )}
          </AnimatedSection>
        </section>

        {/* ── TIRA DE VALORES ──────────────────────────────────── */}
        <AnimatedSection
          className="grid gap-6 pb-16 md:grid-cols-2"
          aria-label="Valores del restaurante"
        >
          {content.values.map((value, i) => (
            <motion.article
              key={value.id}
              className="rounded-[2rem] border border-brand-gold/15 bg-brand-panel/70 px-6 py-8 text-center shadow-glow"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-brand-gold/20 bg-brand-surface text-3xl text-brand-gold">
                <Icon iconKey={value.icon} className="text-3xl" />
              </div>
              <h3 className="mt-6 text-3xl font-semibold text-brand-mist">{value.title}</h3>
              <p className="mt-4 text-lg leading-8 text-brand-sand">{value.description}</p>
            </motion.article>
          ))}
        </AnimatedSection>

        {/* ── FOOTER ───────────────────────────────────────────── */}
        <footer id="reservas" className="border-t border-brand-line/80 pb-10 pt-10 text-center">
          <h2 className="text-4xl font-semibold text-brand-gold sm:text-5xl">
            {content.footer.titleLead}{' '}
            <em className="font-normal italic">{content.footer.titleAccent}</em>
          </h2>
          <p className="mt-2 text-base tracking-[0.18em] text-brand-sand">{content.footer.note}</p>

          {content.footer.reservationsPhone && (
            <p className="mt-6 text-xl text-brand-mist sm:text-2xl">
              <span className="text-brand-sand">{content.footer.reservationsLabel}:</span>{' '}
              <a
                href={`tel:${content.footer.reservationsPhone.replace(/\s+/g, '')}`}
                className="text-brand-gold transition-colors duration-300 hover:text-brand-goldSoft"
              >
                {content.footer.reservationsPhone}
              </a>
            </p>
          )}
          <p className="mt-3 text-base text-brand-sand">{content.footer.openingHours}</p>
          <p className="mt-2 text-base text-brand-sand">{content.footer.address}</p>

          <div className="mt-8 flex items-center gap-4 text-brand-line/80">
            <span className="h-px flex-1 bg-brand-line/80" />
            <p className="text-sm text-brand-sand">{content.footer.rights}</p>
            <span className="h-px flex-1 bg-brand-line/80" />
          </div>
        </footer>
      </div>
    </section>
  );
}

export const HomeView = memo(HomeViewComponent);
