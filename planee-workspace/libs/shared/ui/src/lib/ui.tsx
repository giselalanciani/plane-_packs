import { memo } from 'react';

/**
 * Renderiza un bloque UI base reutilizable para landings.
 * @returns Componente presentacional compartido.
 */
function SharedUiComponent() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold tracking-tight">Shared UI</h1>
    </div>
  );
}

export const SharedUi = memo(SharedUiComponent);

export default SharedUi;
