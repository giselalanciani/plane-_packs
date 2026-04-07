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
    <div className="flex min-h-screen items-center justify-center bg-stone-100 px-4 text-stone-900">
      <div className="rounded-3xl border border-stone-300 bg-white/85 px-6 py-5 text-center shadow-xl shadow-rose-950/10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-900">
          El Probador
        </p>
        <p className="mt-2 text-base text-stone-700">Cargando carta de estación…</p>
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
      <main className="min-h-screen bg-stone-100">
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
