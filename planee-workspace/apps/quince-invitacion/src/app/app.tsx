import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const QuinceInvitacionFeature = lazy(
  () => import('@features/quince-invitacion')
);

/**
 * Renderiza un fallback accesible mientras se carga la landing en lazy.
 * @returns Estado visual de carga.
 */
function AppLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-invitation-night px-4 text-invitation-cream">
      <div className="rounded-3xl border border-invitation-gold/30 bg-invitation-nightSoft/80 px-8 py-6 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.36em] text-invitation-gold">
          Invitacion
        </p>
        <p className="mt-2 text-lg font-semibold">Preparando la fiesta...</p>
      </div>
    </div>
  );
}

/**
 * Configura layout y rutas principales de la aplicacion.
 * @returns Arbol de rutas principal.
 */
export function App() {
  return (
    <main className="min-h-screen bg-invitation-night">
      <Suspense fallback={<AppLoadingFallback />}>
        <Routes>
          <Route path="/" element={<QuinceInvitacionFeature />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </main>
  );
}

export default App;
