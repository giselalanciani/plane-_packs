import { useState } from 'react';

import type { StudioFaqContent, StudioFaqId } from '../../types/planee-studio-landing.types';

interface StudioFaqProps {
  faq: StudioFaqContent;
}

/**
 * Renderiza preguntas frecuentes como acordeon controlado por estado.
 * Solo una respuesta permanece abierta a la vez.
 * @param props Propiedades de la seccion FAQ.
 * @returns Seccion de preguntas y respuestas con interaccion accesible.
 */
export function StudioFaq({ faq }: StudioFaqProps) {
  const [openId, setOpenId] = useState<StudioFaqId | null>(null);

  const toggle = (id: StudioFaqId) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="preguntas" className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.28em] text-studio-accent">FAQ</p>
        <h2 className="mt-3 text-3xl text-studio-ink sm:text-4xl">{faq.title}</h2>
        <p className="mt-4 text-base text-studio-ink/70 sm:text-lg">{faq.description}</p>

        <ul className="mt-10 space-y-3">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;

            return (
              <li
                key={item.id}
                className="rounded-2xl border border-studio-accent/25 bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between p-5 text-left text-base font-semibold text-studio-ink sm:text-lg"
                >
                  <span>{item.question}</span>
                  <svg
                    className={`ml-4 h-5 w-5 flex-shrink-0 text-studio-accent transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 8l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className="px-5 pb-5"
                  >
                    <p className="text-sm leading-relaxed text-studio-ink/75 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

