import { useRef, type HTMLAttributes, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

import { staggerContainer } from './animation-variants';

interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: 'section' | 'div';
}

/**
 * Activa la animación de una sección cuando entra en viewport.
 * @param props Propiedades del contenedor animado.
 * @returns Sección animada con stagger para sus hijos.
 */
export function AnimatedSection({
  children,
  className,
  as = 'section',
  ...rest
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-15% 0px -10% 0px' });
  const Component = as === 'div' ? motion.div : motion.section;

  return (
    <Component
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
