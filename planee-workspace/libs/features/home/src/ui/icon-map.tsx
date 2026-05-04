import type { JSX } from 'react';
import {
  LuLeaf,
  LuUtensils,
  LuCake,
  LuWine,
  LuChefHat,
  LuSprout,
  LuStar,
  LuChevronDown,
  LuDiamond,
} from 'react-icons/lu';

/**
 * Mapa de claves semánticas a componentes de ícono de React.
 */
const ICON_MAP: Record<string, () => JSX.Element> = {
  leaf: () => <LuLeaf />,
  utensils: () => <LuUtensils />,
  cake: () => <LuCake />,
  wine: () => <LuWine />,
  'chef-hat': () => <LuChefHat />,
  sprout: () => <LuSprout />,
  star: () => <LuStar />,
  'chevron-down': () => <LuChevronDown />,
  diamond: () => <LuDiamond />,
};

/**
 * Renderiza el ícono correspondiente a una clave semántica.
 * @param key Clave del ícono a renderizar.
 * @param className Clases Tailwind opcionales para el ícono.
 * @returns Componente de ícono o null si la clave no existe.
 */
export function Icon({ iconKey, className }: { iconKey: string; className?: string }): JSX.Element | null {
  const IconComponent = ICON_MAP[iconKey];
  if (!IconComponent) return null;
  return (
    <span className={className} aria-hidden="true">
      <IconComponent />
    </span>
  );
}
