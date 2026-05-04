import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const PlaneeStudioLandingFeature = lazy(
  () => import('@features/planee-studio-landing')
);

/**
 * Renderiza un fallback accesible mientras carga el feature en lazy loading.
 * @returns Vista de carga inicial de la app.
 */
function AppLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-studio-ink px-4 text-studio-mist">
      <div className="rounded-2xl border border-studio-accent/30 bg-studio-surface px-8 py-6">
        <p className="text-xs uppercase tracking-[0.28em] text-studio-accentSoft">
          Planee Studio
        </p>
        <p className="mt-2 text-lg font-semibold">Cargando experiencia...</p>
      </div>
    </div>
  );
}

/**
 * Define el arbol de rutas principal de la app.
 * @returns Configuracion de rutas con redireccion segura.
 */
export function App() {
  return (
    <main className="min-h-screen bg-studio-mist">
      <Suspense fallback={<AppLoadingFallback />}>
        <Routes>
          <Route path="/" element={<PlaneeStudioLandingFeature />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </main>
  );
}

export default App;
