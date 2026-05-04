import type { Variants } from 'motion/react';

/**
 * Variante base para revelar elementos con un desplazamiento vertical suave.
 */
export const fadeUp = {
  hidden: { opacity: 0, y: 42, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.72, ease: [0.2, 0.65, 0.25, 1] },
  },
} as unknown as Variants;

/**
 * Variante para contenedores que animan a sus hijos en cascada.
 */
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.08,
    },
  },
} as unknown as Variants;

/**
 * Variante para cards con entrada ascendente y respuesta hover suave.
 */
export const cardReveal = {
  hidden: { opacity: 0, y: 36, scale: 0.965, rotateX: -4 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: { duration: 0.56, ease: [0.16, 1, 0.3, 1] },
  },
  hover: {
    y: -8,
    scale: 1.015,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
  tap: {
    y: -2,
    scale: 0.992,
    transition: { duration: 0.16, ease: 'easeOut' },
  },
} as unknown as Variants;
