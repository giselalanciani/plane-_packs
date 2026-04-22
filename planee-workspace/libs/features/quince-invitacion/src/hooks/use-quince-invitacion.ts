import { useMemo } from 'react';

import { quinceInvitacionService } from '../services/quince-invitacion.service';
import {
  QuinceInvitationService,
  QuinceInvitationViewModel,
} from '../types/quince-invitacion.types';

/**
 * Calcula dias restantes hasta la fecha del evento.
 * @param eventDateIso Fecha objetivo en formato ISO.
 * @returns Dias restantes truncados a entero.
 */
function getDaysToEvent(eventDateIso: string): number {
  const eventDate = new Date(eventDateIso).getTime();
  const currentDate = Date.now();
  const rawDays = Math.ceil((eventDate - currentDate) / (1000 * 60 * 60 * 24));

  return Math.max(rawDays, 0);
}

/**
 * Construye un mensaje legible para el contador del evento.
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
 * Encapsula la logica de negocio del feature de invitacion.
 * @param service Servicio de datos de la invitacion.
 * @returns View model listo para la capa de presentacion.
 */
export function useQuinceInvitacion(
  service: QuinceInvitationService = quinceInvitacionService
): QuinceInvitationViewModel {
  return useMemo(() => {
    const eventInfo = service.getEventInfo();
    const daysToEvent = getDaysToEvent(eventInfo.eventDateIso);

    return {
      eventInfo,
      daysToEvent,
      countdownLabel: buildCountdownLabel(daysToEvent),
    };
  }, [service]);
}
