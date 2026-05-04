import type { StudioServicesContent } from '../../types/planee-studio-landing.types';

interface StudioServicesProps {
  services: StudioServicesContent;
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
