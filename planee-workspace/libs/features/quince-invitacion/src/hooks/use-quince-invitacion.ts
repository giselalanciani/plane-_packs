import { useCallback, useEffect, useMemo, useState } from 'react';

import { quinceInvitacionService } from '../services/quince-invitacion.service';
import {
  QuinceCountdown,
  QuinceGuestMessage,
  QuinceMessagePayload,
  QuinceInvitationService,
  QuinceInvitationViewModel,
  QuinceRsvpForm,
  QuinceRsvpPayload,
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
 * Normaliza el formulario para el payload requerido por el endpoint remoto.
 * @param form Estado actual del formulario RSVP.
 * @returns Objeto listo para ser serializado como JSON.
 */
function buildRsvpPayload(form: QuinceRsvpForm): QuinceRsvpPayload {
  return {
    nombre: form.fullName.trim(),
    adultos: form.adults,
    menores: form.minors,
    nombres: form.attendeesNotes.trim(),
    restricciones: form.dietaryRestriction.trim(),
  };
}

/**
 * Construye el payload del mensaje para el endpoint remoto.
 * @param message Texto de dedicatoria escrito por la persona invitada.
 * @param signature Firma elegida para la dedicatoria.
 * @returns Objeto serializable para enviar el mensaje.
 */
function buildMessagePayload(
  message: string,
  signature: string
): QuinceMessagePayload {
  return {
    nombre: signature.trim() || 'Anónimo',
    mensaje: message.trim(),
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
  const [isRsvpSubmitting, setIsRsvpSubmitting] = useState(false);
  const [rsvpError, setRsvpError] = useState<string | null>(null);
  const [isMessageSubmitting, setIsMessageSubmitting] = useState(false);
  const [isMessageSent, setIsMessageSent] = useState(false);
  const [messageDraft, setMessageDraft] = useState('');
  const [messageSignature, setMessageSignature] = useState('');
  const [messages, setMessages] = useState<QuinceGuestMessage[]>([]);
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

  const clearRsvpFeedback = useCallback(() => {
    setIsRsvpConfirmed(false);
    setRsvpError(null);
  }, []);

  const toggleMusic = useCallback(() => {
    setIsMusicMuted((currentValue) => !currentValue);
  }, []);

  const updateFullName = useCallback(
    (value: string) => {
      clearRsvpFeedback();
      setRsvpForm((currentForm) => ({
        ...currentForm,
        fullName: value,
      }));
    },
    [clearRsvpFeedback]
  );

  const increaseAdults = useCallback(() => {
    clearRsvpFeedback();
    setRsvpForm((currentForm) => ({
      ...currentForm,
      adults: currentForm.adults + 1,
    }));
  }, [clearRsvpFeedback]);

  const decreaseAdults = useCallback(() => {
    clearRsvpFeedback();
    setRsvpForm((currentForm) => ({
      ...currentForm,
      adults: Math.max(currentForm.adults - 1, 0),
    }));
  }, [clearRsvpFeedback]);

  const increaseMinors = useCallback(() => {
    clearRsvpFeedback();
    setRsvpForm((currentForm) => ({
      ...currentForm,
      minors: currentForm.minors + 1,
    }));
  }, [clearRsvpFeedback]);

  const decreaseMinors = useCallback(() => {
    clearRsvpFeedback();
    setRsvpForm((currentForm) => ({
      ...currentForm,
      minors: Math.max(currentForm.minors - 1, 0),
    }));
  }, [clearRsvpFeedback]);

  const updateAttendeesNotes = useCallback(
    (value: string) => {
      clearRsvpFeedback();
      setRsvpForm((currentForm) => ({
        ...currentForm,
        attendeesNotes: value,
      }));
    },
    [clearRsvpFeedback]
  );

  const updateDietaryRestriction = useCallback(
    (value: string) => {
      clearRsvpFeedback();
      setRsvpForm((currentForm) => ({
        ...currentForm,
        dietaryRestriction: value,
      }));
    },
    [clearRsvpFeedback]
  );

  const toggleWillAttend = useCallback(() => {
    clearRsvpFeedback();
    setRsvpForm((currentForm) => ({
      ...currentForm,
      willAttend: !currentForm.willAttend,
    }));
  }, [clearRsvpFeedback]);

  const submitRsvp = useCallback(async () => {
    clearRsvpFeedback();

    if (!rsvpForm.fullName.trim()) {
      setRsvpError('Por favor ingresá tu nombre.');
      return;
    }

    setIsRsvpSubmitting(true);

    try {
      await service.submitRsvp(buildRsvpPayload(rsvpForm));
      setIsRsvpConfirmed(true);
      setRsvpForm(createInitialRsvpForm());
    } catch {
      setRsvpError('Hubo un error al enviar la confirmación');
    } finally {
      setIsRsvpSubmitting(false);
    }
  }, [clearRsvpFeedback, rsvpForm, service]);

  const updateMessageDraft = useCallback((value: string) => {
    setIsMessageSent(false);
    setMessageDraft(value);
  }, []);

  const updateMessageSignature = useCallback((value: string) => {
    setIsMessageSent(false);
    setMessageSignature(value);
  }, []);

  const fetchMessages = useCallback(async () => {
    try {
      const data = await service.getMessages();
      setMessages(data);
    } catch {
      // Evita romper la UI principal cuando falla la carga de mensajes.
    }
  }, [service]);

  useEffect(() => {
    void fetchMessages();

    const intervalId = window.setInterval(() => {
      void fetchMessages();
    }, 10000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [fetchMessages]);

  const submitMessage = useCallback(async () => {
    if (!messageDraft.trim() || isMessageSubmitting) {
      return;
    }

    setIsMessageSubmitting(true);

    try {
      await service.submitMessage(
        buildMessagePayload(messageDraft, messageSignature)
      );
      await fetchMessages();
      setIsMessageSent(true);
      setMessageDraft('');
      setMessageSignature('');
    } catch {
      setIsMessageSent(false);
    } finally {
      setIsMessageSubmitting(false);
    }
  }, [fetchMessages, isMessageSubmitting, messageDraft, messageSignature, service]);

  useEffect(() => {
    if (!isMessageSent) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setIsMessageSent(false);
    }, 3000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isMessageSent]);



  return useMemo(() => {
    const countdownLabel = buildCountdownLabel(countdown.days);

    return {
      eventInfo,
      countdown,
      countdownLabel,
      dietaryOptions: ['Ninguna', 'Vegetariano', 'Vegano', 'Celiaco', 'Otro'],
      guestMessages: messages,
      messageDraft,
      messageSignature,
      isMessageSubmitting,
      isMessageSent,
      isMusicMuted,
      rsvpForm,
      isRsvpConfirmed,
      isRsvpSubmitting,
      rsvpError,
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
      updateMessageSignature,
      submitMessage,
    };
  }, [
    eventInfo,
    countdown,
    messages,
    messageDraft,
    messageSignature,
    isMessageSubmitting,
    isMessageSent,
    isMusicMuted,
    rsvpForm,
    isRsvpConfirmed,
    isRsvpSubmitting,
    rsvpError,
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
    updateMessageSignature,
    submitMessage,
  ]);
}
