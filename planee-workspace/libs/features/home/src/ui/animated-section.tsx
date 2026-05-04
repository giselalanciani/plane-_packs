import { useRef, type HTMLAttributes, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';
import { staggerContainer } from './animation-variants';

interface AnimatedSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Wrapper que activa la animación de sus hijos cuando la sección entra en el viewport.
 * Utiliza useInView con un margen de -80px para un disparo natural al hacer scroll.
 * @param props Propiedades del contenedor animado (incluye todos los atributos HTML del div).
 * @returns div animado con stagger container.
 */
export function AnimatedSection({ children, ...rest }: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={rest.className}
      id={rest.id}
      style={rest.style}
    >
      {children}
    </motion.div>
  );
}
