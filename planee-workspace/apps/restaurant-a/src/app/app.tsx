import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import '../styles.css';

const Home = lazy(() => import('@features/home'));

/**
 * Configura layout y enrutamiento principal de la aplicación.
 * @returns Contenedor de rutas de la app.
 */
export function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen">
        <Suspense fallback={<div>Loading...</div>}>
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
