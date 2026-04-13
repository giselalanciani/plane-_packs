/**
 * Registra el service worker de la aplicación para habilitar soporte PWA y caché offline.
 * En desarrollo local elimina registros previos para no interferir con HMR.
 * @returns Promesa resuelta al finalizar el intento de registro o limpieza.
 */
export async function registerServiceWorker(): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  const isProductionBuild = process.env.NODE_ENV === 'production';
  const isSecureRuntime = window.isSecureContext || window.location.hostname === 'localhost';

  if (!isProductionBuild) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.map((registration) => registration.unregister()));

    if ('caches' in window) {
      const cacheKeys = await caches.keys();
      await Promise.all(
        cacheKeys
          .filter((cacheKey) => cacheKey.startsWith('el-probador-pwa'))
          .map((cacheKey) => caches.delete(cacheKey))
      );
    }

    return;
  }

  if (!isSecureRuntime) {
    return;
  }

  const register = async () => {
    try {
      const registration = await navigator.serviceWorker.register('/service-worker.js', {
        scope: '/',
      });

      // Recarga una sola vez cuando un nuevo SW toma control para evitar servir JS viejo.
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        const reloadKey = 'el-probador-sw-reloaded';

        if (sessionStorage.getItem(reloadKey) === '1') {
          return;
        }

        sessionStorage.setItem(reloadKey, '1');
        window.location.reload();
      });

      if (registration.waiting) {
        registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      }

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;

        if (!newWorker) {
          return;
        }

        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            newWorker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    } catch (error) {
      console.error('PWA service worker registration failed:', error);
    }
  };

  if (document.readyState === 'complete') {
    await register();
    return;
  }

  window.addEventListener(
    'load',
    () => {
      void register();
    },
    { once: true }
  );
}
