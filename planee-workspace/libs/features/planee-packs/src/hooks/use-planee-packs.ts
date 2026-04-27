import { useCallback, useMemo, useState } from 'react';

import { planeePacksService } from '../services/planee-packs.service';
import {
  PlaneePackId,
  PlaneePacksService,
  PlaneePacksViewModel,
} from '../types/planee-packs.types';

/**
 * Hook principal que prepara el view model del feature de packs.
 * @param service Servicio de contenido para resolver la data de la landing.
 * @returns View model estable para la capa de UI.
 */
export function usePlaneePacks(
  service: PlaneePacksService = planeePacksService
): PlaneePacksViewModel {
  const content = useMemo(() => service.getLandingContent(), [service]);
  const [selectedPackId, setSelectedPackId] = useState<PlaneePackId>('experiencia');

  /**
   * Marca el pack seleccionado por la persona usuaria.
   * @param packId Identificador del pack activo.
   */
  const selectPack = useCallback((packId: PlaneePackId) => {
    setSelectedPackId(packId);
  }, []);

  return useMemo(
    () => ({
      content,
      selectedPackId,
      selectPack,
    }),
    [content, selectPack, selectedPackId]
  );
}
