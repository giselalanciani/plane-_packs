import { motion } from 'motion/react';

import type { StudioServicesContent } from '../../types/planee-studio-landing.types';

interface StudioServicesProps {
  services: StudioServicesContent;
}

/**
 * Sección de servicios con lista numerada y reveal staggerado.
 * Fondo blanco con separadores horizontales — diseño mobile-first.
 * @param props Propiedades de la sección de servicios.
 * @returns Lista de servicios con números decorativos.
 */
export function StudioServices({ services }: StudioServicesProps) {
  return (
    <section id="servicios" className="bg-studio-mist px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-4xl">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio-muted">
            Servicios
          </p>
          <h2 className="mt-4 text-h2 font-body font-black text-studio-ink">{services.title}</h2>
          <p className="mt-4 max-w-lg text-body-fluid text-studio-fog">
            {services.description}
          </p>
        </motion.div>

        {/* Lista de servicios */}
        <ul className="mt-12 divide-y divide-studio-border">
          {services.items.map((service, i) => (
            <motion.li
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-start gap-6 py-7 transition-colors duration-200"
            >
              {/* Número decorativo */}
              <span className="shrink-0 font-body text-4xl font-light leading-none text-studio-border transition-colors duration-300 group-hover:text-studio-muted sm:text-5xl">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="min-w-0 flex-1 pt-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-studio-muted">
                  {service.kicker}
                </p>
                <h3 className="mt-2 text-h3 font-body font-bold text-studio-ink">{service.title}</h3>
                <p className="mt-2 text-body-fluid text-studio-fog">{service.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}


import type { StudioServicesContent } from '../../types/planee-studio-landing.types';

interface StudioServicesProps {
  services: StudioServicesContent;
}

/**
 * Sección de servicios de Planee Studio con numeración grande y reveal staggerado.
 * Cada servicio se anima al entrar en el viewport con un retardo incremental.
 * @param props Propiedades de la sección de servicios.
 * @returns Grilla de servicios numerados con fondo oscuro.
 */
export function StudioServices({ services }: StudioServicesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="servicios" className="bg-studio-surface px-6 py-24 text-studio-mist sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.32em] text-studio-accent">
            Servicios
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-studio-mist sm:text-4xl lg:text-5xl">
            {services.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-studio-fog sm:text-lg">
            {services.description}
          </p>
        </motion.div>

        {/* Grid de servicios */}
        <div ref={ref} className="mt-16 grid gap-0 sm:grid-cols-2">
          {services.items.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 48 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.13,
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative border-b border-studio-accent/10 p-8 transition-colors duration-300 hover:bg-studio-charcoal sm:p-10 last:border-b-0 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-studio-accent/10"
            >
              {/* Número decorativo */}
              <span className="pointer-events-none absolute right-6 top-4 font-display text-7xl font-bold leading-none text-studio-accent/8 transition-all duration-500 group-hover:text-studio-accent/15 sm:text-8xl">
                {String(i + 1).padStart(2, '0')}
              </span>

              <p className="text-xs uppercase tracking-[0.24em] text-studio-accent">
                {service.kicker}
              </p>
              <h3 className="mt-3 font-display text-xl text-studio-mist sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-studio-fog sm:text-base">
                {service.description}
              </p>

              {/* Indicador hover */}
              <div className="mt-6 h-px w-0 bg-studio-accent transition-all duration-500 group-hover:w-12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


/**
 * Renderiza la seccion de servicios principales de Planee Studio.
 * @param props Propiedades de la seccion de servicios.
 * @returns Grilla de servicios de negocio.
 */
export function StudioServices({ services }: StudioServicesProps) {
  return (
    <section id="servicios" className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.28em] text-studio-accent">Servicios</p>
        <h2 className="mt-3 text-3xl text-studio-ink sm:text-4xl">{services.title}</h2>
        <p className="mt-4 max-w-3xl text-base text-studio-ink/70 sm:text-lg">
          {services.description}
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {services.items.map((service) => (
            <li
              key={service.id}
              className="rounded-2xl border border-studio-accent/30 bg-white p-6 shadow-lg shadow-studio-ink/10 transition hover:-translate-y-1"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-studio-accent">
                {service.kicker}
              </p>
              <h3 className="mt-3 text-xl text-studio-ink">{service.title}</h3>
              <p className="mt-3 text-sm text-studio-ink/75 sm:text-base">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
