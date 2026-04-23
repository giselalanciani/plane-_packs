import { memo } from 'react';
import { motion } from 'motion/react';
import { Mail, Sparkles } from 'lucide-react';

import { QuinceGuestMessage } from '../types/quince-invitacion.types';

export interface MessageEditorialSectionProps {
  honoreeName: string;
  guestMessages: QuinceGuestMessage[];
  messageDraft: string;
  messageSignature: string;
  isMessageSubmitting: boolean;
  isMessageSent: boolean;
  onMessageDraftChange: (value: string) => void;
  onMessageSignatureChange: (value: string) => void;
  onSubmit: () => void;
}

/**
 * Renderiza la sección editorial de mensajes con estética inspirada en un libro premium.
 * @param props Datos y acciones del formulario de mensajes.
 * @returns Sección visual con dedicatorias destacadas y formulario para dejar un mensaje.
 */
function MessageEditorialSectionComponent({
  honoreeName,
  guestMessages,
  messageDraft,
  messageSignature,
  isMessageSubmitting,
  isMessageSent,
  onMessageDraftChange,
  onMessageSignatureChange,
  onSubmit,
}: MessageEditorialSectionProps) {
  const approvedMessages = guestMessages.filter((message) => message.aprobado);

  return (
    <article className="relative overflow-hidden rounded-[32px] border border-white/10 bg-invitation-night px-5 py-20 text-invitation-white shadow-[0_30px_90px_rgba(6,14,28,0.45)] sm:px-8 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_32%,rgba(255,255,255,0.02))]" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:100%_36px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_68%)] blur-2xl" />

      <div className="relative mx-auto max-w-[390px] sm:max-w-[540px] lg:max-w-[760px]">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
            Mensajes
          </p>
          <h2 className="mt-3 font-display text-[28px] font-medium text-white sm:text-[32px]">
            <span className="inline-flex items-center gap-2">
              Dejá tu dedicatoria para este día especial
              <Sparkles className="h-4 w-4 text-invitation-silver" aria-hidden="true" />
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[280px] text-[15px] leading-relaxed text-white/70 sm:max-w-none sm:text-base">
            <span className="inline-flex items-center gap-2">
              Podés escribirle unas palabras y firmar como quieras
              <Mail className="h-4 w-4 text-invitation-silver" aria-hidden="true" />
            </span>
          </p>
        </div>

        {approvedMessages.length > 0 ? (
          <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
            {approvedMessages.map((message, index) => {
              const alignmentClassName = index % 2 === 0 ? 'mr-auto' : 'ml-auto';

              return (
                <motion.blockquote
                  key={message.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  whileHover={{ scale: 1.015, y: -2 }}
                  className={`group relative w-full max-w-[320px] overflow-hidden rounded-[20px] border border-white/10 bg-white/5 px-5 py-5 shadow-[0_8px_20px_rgba(0,0,0,0.1)] backdrop-blur-[10px] transition-transform duration-200 ${alignmentClassName} sm:max-w-[360px]`}
                >
                  <div className="absolute inset-x-5 top-0 h-px bg-white/5" />
                  <p className="text-base italic leading-[1.5] text-white/90">
                    "{message.mensaje}"
                  </p>
                  <footer className="mt-4 text-right text-[13px] text-white/60">
                    — {message.nombre || 'Anónimo'}
                  </footer>
                </motion.blockquote>
              );
            })}
          </div>
        ) : (
          <p className="mt-8 text-center text-sm text-white/65 sm:mt-10">
            Todavía no hay dedicatorias aprobadas.
          </p>
        )}

        <form
          className="mt-8 rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-[14px] sm:mt-10"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <label
            htmlFor="quince-message-editor"
            className="mb-3 block text-[12px] font-semibold uppercase tracking-[0.18em] text-white/55"
          >
            Tu dedicatoria
          </label>
          <textarea
            id="quince-message-editor"
            autoFocus
            value={messageDraft}
            onChange={(event) => {
              onMessageDraftChange(event.target.value);
            }}
            placeholder={`Tu mensaje para ${honoreeName}...`}
            className="h-[144px] w-full resize-none rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-base italic leading-relaxed text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />

          <label
            htmlFor="quince-message-signature"
            className="mb-3 mt-4 block text-[12px] font-semibold uppercase tracking-[0.18em] text-white/55"
          >
            Firma
          </label>
          <input
            id="quince-message-signature"
            type="text"
            value={messageSignature}
            onChange={(event) => {
              onMessageSignatureChange(event.target.value);
            }}
            placeholder="¿Cómo querés firmar? (Ej: Gise, Familia Pérez)"
            className="w-full rounded-[16px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/25"
          />
          <p className="mt-2 text-xs text-white/55">
            Opcional: si no completás este campo, se publica como Anónimo.
          </p>

          <div className="mt-5 flex flex-col items-center gap-3">
            <button
              type="submit"
              disabled={isMessageSubmitting}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 bg-invitation-nightSoft px-5 py-3 text-base font-semibold text-white shadow-[0_0_30px_rgba(30,58,95,0.35)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(30,58,95,0.5)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isMessageSubmitting ? (
                'Enviando...'
              ) : (
                <span className="inline-flex items-center gap-2">
                  Enviar dedicatoria
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </button>
            <p
              className={`rounded-full border border-white/10 bg-white/10 px-4 py-2 text-center text-sm text-white/80 transition-all duration-500 ${
                isMessageSent
                  ? 'translate-y-0 opacity-100'
                  : 'pointer-events-none -translate-y-1 opacity-0'
              }`}
              role="status"
            >
              <span className="inline-flex items-center gap-2">
                Gracias por tu mensaje
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
            </p>
          </div>
        </form>
      </div>
    </article>
  );
}

export const MessageEditorialSection = memo(MessageEditorialSectionComponent);