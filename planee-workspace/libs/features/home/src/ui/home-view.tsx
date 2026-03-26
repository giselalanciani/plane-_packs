import { memo } from 'react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

import { HomeViewModel } from '../types/home.types';

export interface HomeViewProps {
  viewModel: HomeViewModel;
}

/**
 * Renderiza la vista presentacional de Home sin lógica de negocio.
 * @param props Propiedades necesarias para mostrar el contenido.
 * @returns Componente visual de Home.
 */
function HomeViewComponent({ viewModel }: HomeViewProps) {
  const {
    content: { title, subtitle, description },
    screenReaderDescription,
  } = viewModel;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-3 p-6 text-center">
      <VisuallyHidden.Root>{screenReaderDescription}</VisuallyHidden.Root>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-lg font-medium">{subtitle}</p>
      <p className="text-base leading-7">{description}</p>
    </section>
  );
}

export const HomeView = memo(HomeViewComponent);
