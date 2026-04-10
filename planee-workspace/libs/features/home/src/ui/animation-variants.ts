import type { Variants } from 'motion/react';

/**
 * Variante que hace subir y aparecer un elemento desde abajo.
 * Usada en cards, encabezados y bloques de contenido.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

/**
 * Variante de fade simple sin desplazamiento.
 * Usada en tabs y elementos que sólo necesitan aparecer.
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

/**
 * Contenedor que dispara la animación de sus hijos en cascada (stagger).
 * Se combina con fadeUp o fadeIn en los elementos hijo.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};
