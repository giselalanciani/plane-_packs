import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import type { StudioFaqContent, StudioFaqId } from '../../types/planee-studio-landing.types';

interface StudioFaqProps {
  faq: StudioFaqContent;
}

/**
 * Sección FAQ minimalista con acordeón de bordes horizontales.
 * El ícono "+" rota a "×" al abrir (duration: 0.2, ease: easeOut según spec).
 * Solo una respuesta abierta a la vez.
 * @param props Propiedades de la sección FAQ.
 * @returns Lista de preguntas frecuentes con interacción accesible.
 */
export function StudioFaq({ faq }: StudioFaqProps) {
  const [openId, setOpenId] = useState<StudioFaqId | null>(null);
  const toggle = (id: StudioFaqId) => setOpenId((p) => (p === id ? null : id));

  return (
    <section id="preguntas" className="bg-muted px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-4xl">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">FAQ</p>
          <h2 className="mt-4 text-h2 font-body font-black text-foreground">{faq.title}</h2>
        </motion.div>

        {/* Lista */}
        <ul className="mt-12 divide-y divide-studio-border border-t border-studio-border">
          {faq.items.map((item, i) => {
            const isOpen = openId === item.id;
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${item.id}`}
                  id={`faq-btn-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-muted-foreground"
                >
                  <span className="text-base font-medium text-foreground sm:text-lg">
                    {item.question}
                  </span>

                  {/* Ícono + rota a × con duration:0.2, ease:easeOut (spec) */}
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="shrink-0 text-2xl font-light leading-none text-foreground"
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${item.id}`}
                      key={`ans-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="pb-7 pr-10 text-body-fluid text-muted-foreground">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
