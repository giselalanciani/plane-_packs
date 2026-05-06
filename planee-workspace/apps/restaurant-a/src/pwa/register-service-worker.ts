/**
 * Registra el service worker de la aplicación para habilitar soporte PWA y caché offline.
 * En desarrollo local elimina registros previos para no interferir con HMR.
 * @returns Promesa resuelta al finalizar el intento de registro o limpieza.
 */
export async function registerServiceWorker(): Promise<void> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  // Cleanup forzado para eliminar versiones viejas retenidas por SW y caché PWA.
  const registrations = await navigator.serviceWorker.getRegistrations();
  const hadRegistrations = registrations.length > 0;
  await Promise.all(registrations.map((registration) => registration.unregister()));

  if ('caches' in window) {
    const cacheKeys = await caches.keys();
    await Promise.all(
      cacheKeys
        .filter((cacheKey) => cacheKey.startsWith('el-probador-pwa'))
        .map((cacheKey) => caches.delete(cacheKey))
    );
  }

  // Recarga una sola vez para asegurar que la sesión salga del SW previamente activo.
  const reloadKey = 'el-probador-sw-cleanup-reloaded';
  if (hadRegistrations && sessionStorage.getItem(reloadKey) !== '1') {
    sessionStorage.setItem(reloadKey, '1');
    window.location.reload();
  }
}
