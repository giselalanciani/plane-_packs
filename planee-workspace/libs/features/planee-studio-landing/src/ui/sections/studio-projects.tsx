import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

import type {
  StudioProjectItem,
  StudioProjectsContent,
} from '../../types/planee-studio-landing.types';

interface StudioProjectsProps {
  projects: StudioProjectsContent;
}

interface ProjectCardProps {
  project: StudioProjectItem;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

/**
 * Tarjeta individual de proyecto con efecto sticky stacking.
 * El wrapper div sticky se pega a una posición top escalonada.
 * El motion.div interno escala según el progreso del scroll.
 * @param props Propiedades de la tarjeta con rango y escala objetivo.
 * @returns Tarjeta apilable con scale dinámico.
 */
function ProjectCard({ project, index, progress, range, targetScale }: ProjectCardProps) {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      className="sticky pt-12 md:pt-16"
      style={{ top: `calc(2rem + ${index * 1.5}rem)` }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="relative overflow-hidden rounded-3xl border border-studio-border bg-background"
      >
        <div className="p-6 sm:p-8">
          {/* Número + categoría / año */}
          <div className="flex items-start justify-between">
            <span className="font-body text-6xl font-light leading-none text-studio-border sm:text-7xl">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">{project.category}</p>
              {project.year && (
                <p className="text-sm text-muted-foreground">{project.year}</p>
              )}
            </div>
          </div>

          {/* Título */}
          <h3 className="mt-6 text-h3 font-body font-bold text-foreground">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

          {/* Separador */}
          <div className="mt-5 h-px w-full bg-studio-border" />

          {/* CTA */}
          <div className="mt-5">
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 transition-opacity hover:opacity-70"
            >
              <span className="text-sm font-semibold text-foreground">Ver Proyecto</span>
              <motion.div
                className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground text-foreground"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                  <path
                    d="M2 11L11 2M11 2H4M11 2v7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Sección de proyectos con efecto sticky stacking cards.
 * El scroll trackea el contenedor completo. Cada tarjeta se pega
 * en un top escalonado y escala hacia el targetScale mientras avanza el scroll.
 * @param props Propiedades de la sección de proyectos.
 * @returns Tarjetas apiladas con profundidad visual progresiva.
 */
export function StudioProjects({
  projects,
}: StudioProjectsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const total = projects.items.length;

  return (
    <section id="proyectos" className="bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-4xl">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Trabajos Recientes
          </p>
          <h2 className="mt-4 text-h2 font-body font-black text-foreground">{projects.title}</h2>
        </motion.div>

        {/* Contenedor de stacking cards — pb-96 da espacio para que se complete la animación */}
        <div ref={containerRef} className="relative mt-12 pb-96">
          {projects.items.map((project, i) => {
            const targetScale = 1 - (total - i) * 0.05;
            const range: [number, number] = [i * (1 / total), 1];

            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                progress={scrollYProgress}
                range={range}
                targetScale={targetScale}
              />
            );
          })}
        </div>


      </div>
    </section>
  );
}
