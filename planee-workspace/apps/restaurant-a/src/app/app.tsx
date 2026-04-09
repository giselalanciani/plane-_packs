import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import '../styles.css';

const Home = lazy(() => import('@features/home'));

/**
 * Renderiza un estado de carga ligero para la navegación inicial.
 * @returns Contenido de espera mientras se resuelve la ruta lazy.
 */
function AppLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-ink px-4 text-brand-mist">
      <div className="rounded-[2rem] border border-brand-gold/25 bg-brand-surface/90 px-6 py-5 text-center shadow-glow backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-gold">
          Carta de Estación
        </p>
        <p className="mt-2 text-base text-brand-sand">Preparando la experiencia gastronómica…</p>
      </div>
    </div>
  );
}

/**
 * Configura layout y enrutamiento principal de la aplicación.
 * @returns Contenedor de rutas de la app.
 */
export function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-brand-ink">
        <Suspense fallback={<AppLoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  );
}

export default App;
