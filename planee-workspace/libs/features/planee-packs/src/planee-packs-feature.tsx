import { usePlaneePacks } from './hooks/use-planee-packs';
import { PlaneePacksView } from './ui/planee-packs-view';

/**
 * Coordina la composicion entre la logica y la presentacion de la landing de packs.
 * @returns Feature listo para ser consumido desde el router de la app.
 */
export function PlaneePacksFeature() {
  const viewModel = usePlaneePacks();

  return <PlaneePacksView viewModel={viewModel} />;
}

export default PlaneePacksFeature;
