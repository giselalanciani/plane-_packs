import { useMemo } from 'react';

import { planeeStudioLandingService } from '../services/planee-studio-landing.service';
import {
  PlaneeStudioLandingService,
  PlaneeStudioLandingViewModel,
} from '../types/planee-studio-landing.types';

/**
 * Prepara el view model de la feature de Planee Studio Landing.
 * @param service Servicio que provee el contenido de la landing.
 * @returns View model listo para ser consumido por la UI.
 */
export function usePlaneeStudioLanding(
  service: PlaneeStudioLandingService = planeeStudioLandingService
): PlaneeStudioLandingViewModel {
  return useMemo(() => service.getContent(), [service]);
}
