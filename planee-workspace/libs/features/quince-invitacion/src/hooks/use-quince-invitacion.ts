import { useCallback, useEffect, useMemo, useState } from 'react';

import { quinceInvitacionService } from '../services/quince-invitacion.service';
import {
  QuinceCountdown,
  QuinceRsvpForm,
  QuinceInvitationService,
  QuinceInvitationViewModel,
} from '../types/quince-invitacion.types';

/**
 * Convierte milisegundos restantes en un contador legible.
 * @param remainingMs Tiempo restante en milisegundos.
 * @returns Estructura de dias, horas, minutos y segundos.
 */
function buildCountdown(remainingMs: number): QuinceCountdown {
  const safeRemaining = Math.max(remainingMs, 0);
  const days = Math.floor(safeRemaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((safeRemaining / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((safeRemaining / (1000 * 60)) % 60);
  const seconds = Math.floor((safeRemaining / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * Genera etiqueta principal del contador.
 * @param daysToEvent Dias restantes para la celebracion.
 * @returns Mensaje para encabezado del contador.
 */
function buildCountdownLabel(daysToEvent: number): string {
  if (daysToEvent === 0) {
    return 'Hoy es la gran noche';
  }

  if (daysToEvent === 1) {
    return 'Falta 1 dia';
  }

  return `Faltan ${daysToEvent} dias`;
}

/**
 * Crea el estado inicial del formulario RSVP.
 * @returns Formulario inicial sin datos cargados.
 */
function createInitialRsvpForm(): QuinceRsvpForm {
  return {
    fullName: '',
    adults: 0,
    minors: 0,
    attendeesNotes: '',
    dietaryRestriction: 'Ninguna',
    willAttend: true,
  };
}

/**
 * Encapsula la logica de negocio del feature de invitacion.
 * @param service Servicio de datos de la invitacion.
 * @returns View model listo para la capa de presentacion.
 */
export function useQuinceInvitacion(
  service: QuinceInvitationService = quinceInvitacionService
): QuinceInvitationViewModel {
  const eventInfo = useMemo(() => service.getEventInfo(), [service]);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isRsvpConfirmed, setIsRsvpConfirmed] = useState(false);
  const [isMessageSent, setIsMessageSent] = useState(false);
  const [messageDraft, setMessageDraft] = useState('');
  const [rsvpForm, setRsvpForm] = useState<QuinceRsvpForm>(() =>
    createInitialRsvpForm()
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const countdown = useMemo(() => {
    const eventMs = new Date(eventInfo.eventDateIso).getTime();

    return buildCountdown(eventMs - currentTime);
  }, [eventInfo.eventDateIso, currentTime]);

  const toggleMusic = useCallback(() => {
    setIsMusicMuted((currentValue) => !currentValue);
  }, []);

  const updateFullName = useCallback((value: string) => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      fullName: value,
    }));
  }, []);

  const increaseAdults = useCallback(() => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      adults: currentForm.adults + 1,
    }));
  }, []);

  const decreaseAdults = useCallback(() => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      adults: Math.max(currentForm.adults - 1, 0),
    }));
  }, []);

  const increaseMinors = useCallback(() => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      minors: currentForm.minors + 1,
    }));
  }, []);

  const decreaseMinors = useCallback(() => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      minors: Math.max(currentForm.minors - 1, 0),
    }));
  }, []);

  const updateAttendeesNotes = useCallback((value: string) => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      attendeesNotes: value,
    }));
  }, []);

  const updateDietaryRestriction = useCallback((value: string) => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      dietaryRestriction: value,
    }));
  }, []);

  const toggleWillAttend = useCallback(() => {
    setRsvpForm((currentForm) => ({
      ...currentForm,
      willAttend: !currentForm.willAttend,
    }));
  }, []);

  const submitRsvp = useCallback(() => {
    setIsRsvpConfirmed(true);
  }, []);

  const updateMessageDraft = useCallback((value: string) => {
    setIsMessageSent(false);
    setMessageDraft(value);
  }, []);

  const submitMessage = useCallback(() => {
    if (!messageDraft.trim()) {
      return;
    }

    setIsMessageSent(true);
    setMessageDraft('');
  }, [messageDraft]);

  return useMemo(() => {
    const countdownLabel = buildCountdownLabel(countdown.days);

    return {
      eventInfo,
      countdown,
      countdownLabel,
      dietaryOptions: ['Ninguna', 'Vegetariano', 'Vegano', 'Celiaco', 'Otro'],
      isMusicMuted,
      rsvpForm,
      isRsvpConfirmed,
      messageDraft,
      isMessageSent,
      toggleMusic,
      updateFullName,
      increaseAdults,
      decreaseAdults,
      increaseMinors,
      decreaseMinors,
      updateAttendeesNotes,
      updateDietaryRestriction,
      toggleWillAttend,
      submitRsvp,
      updateMessageDraft,
      submitMessage,
    };
  }, [
    eventInfo,
    countdown,
    isMusicMuted,
    rsvpForm,
    isRsvpConfirmed,
    messageDraft,
    isMessageSent,
    toggleMusic,
    updateFullName,
    increaseAdults,
    decreaseAdults,
    increaseMinors,
    decreaseMinors,
    updateAttendeesNotes,
    updateDietaryRestriction,
    toggleWillAttend,
    submitRsvp,
    updateMessageDraft,
    submitMessage,
  ]);
}
