import type { Variants } from 'motion/react';

/**
 * Variante que hace subir y aparecer un elemento desde abajo.
 * Usada en cards, encabezados y bloques de contenido.
 */
export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
} as unknown as Variants;

/**
 * Variante de fade simple sin desplazamiento.
 * Usada en tabs y elementos que sólo necesitan aparecer.
 */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
} as unknown as Variants;

/**
 * Contenedor que dispara la animación de sus hijos en cascada (stagger).
 * Se combina con fadeUp o fadeIn en los elementos hijo.
 */
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
} as unknown as Variants;
