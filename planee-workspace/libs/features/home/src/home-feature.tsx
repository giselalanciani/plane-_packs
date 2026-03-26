import { useHome } from './hooks/use-home';
import { HomeView } from './ui/home-view';

/**
 * Coordina la composición entre lógica y presentación del feature Home.
 * @returns Feature Home listo para usar desde el enrutador.
 */
export function HomeFeature() {
  const viewModel = useHome();

  return <HomeView viewModel={viewModel} />;
}

export default HomeFeature;
