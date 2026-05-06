import { motion } from 'motion/react';

import type { StudioContactContent } from '../../types/planee-studio-landing.types';

interface StudioContactProps {
  contact: StudioContactContent;
}

/**
 * Sección de contacto "Trabajemos Juntos" con email prominente.
 * Tipografía mixta: palabras alternas Inter black / DM Serif italic.
 * CTA de WhatsApp touch-friendly con whileTap scale:0.95.
 * @param props Propiedades de contacto.
 * @returns Sección de conversión final minimalista.
 */
export function StudioContact({ contact }: StudioContactProps) {
  return (
    <section id="contacto" className="bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-4xl">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Hablemos
          </p>
        </motion.div>

        {/* Título mixto — palabras alternas serif/sans */}
        <div
          className="mt-4 overflow-hidden"
          aria-label={contact.title}
        >
          {contact.title.split(' ').map((word, i) => (
            <motion.div
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <span
                className={`block text-h2 leading-tight ${
                  i % 2 === 0
                    ? 'font-body font-black text-foreground'
                    : 'font-display italic font-normal text-muted-foreground'
                }`}
              >
                {word}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-md text-body-fluid text-muted-foreground"
        >
          {contact.description}
        </motion.p>

        {/* Separador animado */}
        <motion.div
          className="mt-8 h-px bg-studio-border"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          style={{ originX: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* CTA WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.5, duration: 0.55 }}
          className="mt-8"
        >
          <motion.a
            href={contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-80 sm:w-auto sm:px-10"
            whileTap={{ scale: 0.95 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.862L.057 23.213a.75.75 0 00.93.93l5.352-1.474A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.51-5.177-1.4l-.37-.22-3.835 1.056 1.056-3.835-.22-.37A9.95 9.95 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.472-7.618c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            </svg>
            {contact.whatsappLabel}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
