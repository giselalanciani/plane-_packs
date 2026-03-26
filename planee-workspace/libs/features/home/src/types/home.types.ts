/**
 * Representa el contenido principal mostrado en la vista Home.
 */
export interface HomeContent {
  title: string;
  subtitle: string;
  description: string;
}

/**
 * Define el estado de presentación consumido por la capa de UI.
 */
export interface HomeViewModel {
  content: HomeContent;
  screenReaderDescription: string;
}

/**
 * Contrato de la capa de datos para obtener contenido de Home.
 */
export interface HomeContentService {
  getHomeContent: () => HomeContent;
}
