import { usePlaneeStudioLanding } from './hooks/use-planee-studio-landing';
import { PlaneeStudioLandingView } from './ui/planee-studio-landing-view';

/**
 * Coordina la composicion entre logica y presentacion de la feature.
 * @returns Feature Planee Studio Landing lista para rutas lazy.
 */
export function PlaneeStudioLandingFeature() {
  const viewModel = usePlaneeStudioLanding();

  return <PlaneeStudioLandingView viewModel={viewModel} />;
}

export default PlaneeStudioLandingFeature;
