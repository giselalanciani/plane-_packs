import type { StudioContactContent } from '../../types/planee-studio-landing.types';

interface StudioContactProps {
  contact: StudioContactContent;
}

/**
 * Renderiza la seccion de contacto principal con CTA de WhatsApp.
 * @param props Propiedades de contacto.
 * @returns Seccion de conversion final.
 */
export function StudioContact({ contact }: StudioContactProps) {
  return (
    <section id="contacto" className="bg-studio-ink px-6 py-16 text-studio-mist sm:px-10 lg:px-14">
      <div className="mx-auto max-w-4xl rounded-3xl border border-studio-accent/25 bg-studio-surface p-8 text-center shadow-2xl shadow-black/20 sm:p-12">
        <p className="text-xs uppercase tracking-[0.28em] text-studio-accentSoft">Contacto</p>
        <h2 className="mt-4 text-3xl sm:text-4xl">{contact.title}</h2>
        <p className="mt-4 text-base text-studio-mist/80 sm:text-lg">{contact.description}</p>
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-xl bg-studio-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-studio-ink transition hover:bg-studio-accentSoft"
        >
          {contact.whatsappLabel}
        </a>
      </div>
    </section>
  );
}
