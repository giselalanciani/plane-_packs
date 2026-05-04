import type { StudioFooterContent } from '../../types/planee-studio-landing.types';

interface StudioFooterProps {
  footer: StudioFooterContent;
}

/**
 * Renderiza el footer institucional de Planee Studio.
 * @param props Propiedades del footer.
 * @returns Pie de pagina principal.
 */
export function StudioFooter({ footer }: StudioFooterProps) {
  return (
    <footer className="bg-studio-surface px-6 py-10 text-studio-mist sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-studio-accent/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-semibold">{footer.brand}</p>
          <p className="text-sm text-studio-mist/70">{footer.location}</p>
        </div>
        <p className="text-sm text-studio-mist/70">{footer.rights}</p>
      </div>
    </footer>
  );
}
