import { useQuinceInvitacion } from './hooks/use-quince-invitacion';
import { QuinceInvitacionView } from './ui/quince-invitacion-view';

/**
 * Coordina logica y presentacion de la landing de invitacion.
 * @returns Feature de invitacion listo para el enrutador.
 */
export function QuinceInvitacionFeature() {
  const viewModel = useQuinceInvitacion();

  return <QuinceInvitacionView viewModel={viewModel} />;
}

export default QuinceInvitacionFeature;
