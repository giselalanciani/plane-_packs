import type { StudioProjectsContent } from '../../types/planee-studio-landing.types';

interface StudioProjectsProps {
  projects: StudioProjectsContent;
  legacyPath: string;
  legacyLabel: string;
}

/**
 * Renderiza la seccion de proyectos destacados con acceso a la version legada.
 * @param props Propiedades de la seccion de proyectos.
 * @returns Grilla de casos y CTA de legado.
 */
export function StudioProjects({
  projects,
  legacyPath,
  legacyLabel,
}: StudioProjectsProps) {
  return (
    <section id="proyectos" className="bg-studio-surface px-6 py-16 text-studio-mist sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.28em] text-studio-accentSoft">Proyectos</p>
        <h2 className="mt-3 text-3xl sm:text-4xl">{projects.title}</h2>
        <p className="mt-4 max-w-3xl text-base text-studio-mist/75 sm:text-lg">
          {projects.description}
        </p>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {projects.items.map((project) => (
            <li
              key={project.id}
              className="rounded-2xl border border-studio-accent/25 bg-studio-mist/5 p-4 shadow-xl shadow-studio-ink/20"
            >
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                className="h-52 w-full rounded-xl object-cover"
                loading="lazy"
              />
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-studio-accentSoft">
                {project.category}
              </p>
              <h3 className="mt-2 text-xl">{project.title}</h3>
              <p className="mt-2 text-sm text-studio-mist/75">{project.description}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex rounded-lg border border-studio-accent/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-studio-accentSoft transition hover:bg-studio-accent/10"
              >
                Ver proyecto
              </a>
            </li>
          ))}
        </ul>

        <a
          href={legacyPath}
          className="mt-8 inline-flex rounded-xl bg-studio-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-studio-ink transition hover:bg-studio-accentSoft"
        >
          {legacyLabel}
        </a>
      </div>
    </section>
  );
}
