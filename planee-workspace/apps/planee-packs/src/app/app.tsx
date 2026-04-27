import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const PlaneePacksFeature = lazy(() => import('@features/planee-packs'));

/**
 * Renderiza un estado de carga breve mientras se descarga el feature principal.
 * @returns Indicador visual de carga.
 */
function AppLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-planee-base px-6 text-planee-ink">
      <p className="animate-pulse text-sm font-semibold tracking-[0.16em] text-planee-muted">
        Cargando experiencia...
      </p>
    </div>
  );
}

/**
 * Define el layout base y el enrutado lazy de la aplicacion.
 * @returns Arbol de rutas principal de la app.
 */
export function App() {
  return (
    <main className="min-h-screen bg-planee-base">
      <Suspense fallback={<AppLoadingFallback />}>
        <Routes>
          <Route path="/" element={<PlaneePacksFeature />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </Suspense>
    </main>
  );
}

export default App;
