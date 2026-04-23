import { memo, useCallback, useEffect, useRef, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CircleCheckBig } from 'lucide-react';

import { QuinceRsvpForm } from '../types/quince-invitacion.types';

export interface RsvpFormProps {
  dietaryOptions: string[];
  rsvpForm: QuinceRsvpForm;
  isRsvpConfirmed: boolean;
  isRsvpSubmitting: boolean;
  rsvpError: string | null;
  onSubmit: () => Promise<void>;
  onFullNameChange: (value: string) => void;
  onIncreaseAdults: () => void;
  onDecreaseAdults: () => void;
  onIncreaseMinors: () => void;
  onDecreaseMinors: () => void;
  onAttendeesNotesChange: (value: string) => void;
  onDietaryRestrictionChange: (value: string) => void;
  onToggleWillAttend: () => void;
}

/**
 * Renderiza el formulario RSVP con estados de carga, éxito y error.
 * @param props Propiedades visuales y callbacks necesarios para operar el formulario.
 * @returns Formulario listo para confirmar asistencia sin salir de la landing.
 */
function RsvpFormComponent({
  dietaryOptions,
  rsvpForm,
  isRsvpConfirmed,
  isRsvpSubmitting,
  rsvpError,
  onSubmit,
  onFullNameChange,
  onIncreaseAdults,
  onDecreaseAdults,
  onIncreaseMinors,
  onDecreaseMinors,
  onAttendeesNotesChange,
  onDietaryRestrictionChange,
  onToggleWillAttend,
}: RsvpFormProps) {
  const successMessageRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!isRsvpConfirmed) {
      return;
    }

    successMessageRef.current?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'center',
    });
  }, [isRsvpConfirmed]);

  /**
   * Gestiona el envío asíncrono del formulario evitando la recarga de la página.
   * @param event Evento submit del formulario.
   * @returns Promesa resuelta cuando finaliza el envío.
   */
  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      await onSubmit();
    },
    [onSubmit]
  );

  return (
    <form
      className="mt-5 space-y-4"
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
    >
      <div>
        <label htmlFor="full-name" className="text-sm font-medium text-invitation-nightSoft">
          Nombre y apellido
        </label>
        <input
          id="full-name"
          required
          value={rsvpForm.fullName}
          onChange={(event) => onFullNameChange(event.target.value)}
          placeholder="Tu nombre completo"
          disabled={isRsvpSubmitting}
          className="mt-2 h-12 w-full rounded-xl border border-invitation-stroke bg-invitation-white px-3 text-base outline-none focus:border-invitation-nightSoft disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>

      <div>
        <p className="text-sm font-medium text-invitation-nightSoft">
          Cantidad de asistentes
        </p>

        <div className="mt-2 space-y-3">
          <div className="flex h-12 items-center justify-between rounded-xl border border-invitation-silver/30 bg-white/75 px-3 shadow-[0_6px_18px_rgba(10,26,47,0.03)]">
            <p className="text-base">Adultos</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onDecreaseAdults}
                disabled={isRsvpSubmitting}
                className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Disminuir adultos"
              >
                -
              </button>
              <p className="w-6 text-center text-base">{rsvpForm.adults}</p>
              <button
                type="button"
                onClick={onIncreaseAdults}
                disabled={isRsvpSubmitting}
                className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Aumentar adultos"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex h-12 items-center justify-between rounded-xl border border-invitation-silver/30 bg-white/75 px-3 shadow-[0_6px_18px_rgba(10,26,47,0.03)]">
            <p className="text-base">Menores</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onDecreaseMinors}
                disabled={isRsvpSubmitting}
                className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Disminuir menores"
              >
                -
              </button>
              <p className="w-6 text-center text-base">{rsvpForm.minors}</p>
              <button
                type="button"
                onClick={onIncreaseMinors}
                disabled={isRsvpSubmitting}
                className="h-8 w-8 rounded-lg border border-invitation-silver text-lg transition-transform duration-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Aumentar menores"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="attendees-notes"
          className="text-sm font-medium text-invitation-nightSoft"
        >
          Indicar nombres de los asistentes
        </label>
        <textarea
          id="attendees-notes"
          value={rsvpForm.attendeesNotes}
          onChange={(event) => onAttendeesNotesChange(event.target.value)}
          placeholder="Nombres de todos los asistentes"
          disabled={isRsvpSubmitting}
          className="mt-2 h-[100px] w-full rounded-xl border border-invitation-stroke px-3 py-3 text-base outline-none focus:border-invitation-nightSoft disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>

      <div>
        <label
          htmlFor="dietary-restriction"
          className="text-sm font-medium text-invitation-nightSoft"
        >
          ¿Alguna restricción alimentaria? (opcional)
        </label>
        <select
          id="dietary-restriction"
          value={rsvpForm.dietaryRestriction}
          onChange={(event) => onDietaryRestrictionChange(event.target.value)}
          disabled={isRsvpSubmitting}
          className="mt-2 h-12 w-full rounded-xl border border-invitation-stroke px-3 text-base outline-none focus:border-invitation-nightSoft disabled:cursor-not-allowed disabled:opacity-70"
        >
          {dietaryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm text-invitation-nightSoft">
        <input
          type="checkbox"
          checked={!rsvpForm.willAttend}
          onChange={onToggleWillAttend}
          disabled={isRsvpSubmitting}
          className="h-4 w-4 rounded border-invitation-silver"
        />
        En caso de no poder asistir, no asistiré
      </label>

      <button
        type="submit"
        disabled={isRsvpSubmitting}
        className="inline-flex h-[52px] w-full items-center justify-center rounded-[14px] bg-invitation-night text-base font-semibold text-invitation-white shadow-[0_8px_24px_rgba(10,26,47,0.18)] transition-transform duration-200 hover:scale-105 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:scale-100 disabled:opacity-70 disabled:shadow-none"
      >
        {isRsvpSubmitting ? 'Enviando...' : 'Confirmar asistencia'}
      </button>

      {rsvpError ? (
        <p
          className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-center text-sm text-rose-700"
          role="alert"
        >
          {rsvpError}
        </p>
      ) : null}

      <motion.p
        ref={successMessageRef}
        initial={false}
        animate={
          isRsvpConfirmed
            ? { opacity: 1, scale: 1, height: 'auto' }
            : { opacity: 0, scale: 0.96, height: 0 }
        }
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="overflow-hidden rounded-xl bg-invitation-success px-3 py-2 text-center text-sm text-invitation-night"
        role="status"
      >
        <span className="inline-flex items-center gap-2">
          ¡Gracias! Tu asistencia fue confirmada
          <CircleCheckBig className="h-4 w-4" aria-hidden="true" />
        </span>
      </motion.p>
    </form>
  );
}

export const RsvpForm = memo(RsvpFormComponent);
