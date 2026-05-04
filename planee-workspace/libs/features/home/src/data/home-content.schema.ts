import { HomeContent, HomeLanguage, MenuDishTone } from '../types/home.types';

export interface RawMenuItem {
  id: string;
  titulo: string;
  descripcion: string;
  precio: string;
  badge?: string;
  visualHint?: string;
  tone?: MenuDishTone;
}

export interface RawMenuSection {
  id: string;
  label: string;
  items: RawMenuItem[];
}

export interface RawMenuCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  secciones: RawMenuSection[];
}

export interface RawHomeContent {
  restaurantName: string;
  hero: HomeContent['hero'];
  intro: HomeContent['intro'];
  values: HomeContent['values'];
  footer: HomeContent['footer'];
  menu: RawMenuCategory[];
}

export type RawHomeContentByLanguage = Record<HomeLanguage, RawHomeContent>;

const VALID_TONES: MenuDishTone[] = [
  'garden',
  'sunset',
  'ocean',
  'earth',
  'berry',
  'cocoa',
];

/**
 * Verifica si un valor es un objeto plano indexable.
 * @param value Valor a evaluar.
 * @returns Verdadero cuando el valor es un registro.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/**
 * Obtiene un campo string obligatorio y lanza error si es inválido.
 * @param record Objeto origen.
 * @param key Clave a leer.
 * @param path Ruta legible para mensajes de error.
 * @returns Valor string validado.
 */
function readRequiredString(
  record: Record<string, unknown>,
  key: string,
  path: string
): string {
  const value = record[key];
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Datasource inválido: ${path}.${key} debe ser un string no vacío.`);
  }
  return value;
}

/**
 * Obtiene un campo string opcional y valida su tipo cuando existe.
 * @param record Objeto origen.
 * @param key Clave opcional.
 * @param path Ruta legible para mensajes de error.
 * @returns Valor string o undefined.
 */
function readOptionalString(
  record: Record<string, unknown>,
  key: string,
  path: string
): string | undefined {
  const value = record[key];
  if (value === undefined) {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new Error(`Datasource inválido: ${path}.${key} debe ser string cuando está presente.`);
  }

  return value;
}

/**
 * Valida y normaliza un item del menú.
 * @param candidate Valor candidato.
 * @param path Ruta legible de la estructura.
 * @returns Item crudo validado.
 */
function parseRawMenuItem(candidate: unknown, path: string): RawMenuItem {
  if (!isRecord(candidate)) {
    throw new Error(`Datasource inválido: ${path} debe ser un objeto.`);
  }

  const tone = readOptionalString(candidate, 'tone', path);
  if (tone !== undefined && !VALID_TONES.includes(tone as MenuDishTone)) {
    throw new Error(`Datasource inválido: ${path}.tone tiene un valor no permitido.`);
  }

  return {
    id: readRequiredString(candidate, 'id', path),
    titulo: readRequiredString(candidate, 'titulo', path),
    descripcion: readRequiredString(candidate, 'descripcion', path),
    precio: readRequiredString(candidate, 'precio', path),
    badge: readOptionalString(candidate, 'badge', path),
    visualHint: readOptionalString(candidate, 'visualHint', path),
    tone: tone as MenuDishTone | undefined,
  };
}

/**
 * Valida y normaliza una sección del menú.
 * @param candidate Valor candidato.
 * @param path Ruta legible de la estructura.
 * @returns Sección cruda validada.
 */
function parseRawMenuSection(candidate: unknown, path: string): RawMenuSection {
  if (!isRecord(candidate)) {
    throw new Error(`Datasource inválido: ${path} debe ser un objeto.`);
  }

  const items = candidate.items;
  if (!Array.isArray(items)) {
    throw new Error(`Datasource inválido: ${path}.items debe ser un arreglo.`);
  }

  return {
    id: readRequiredString(candidate, 'id', path),
    label: readRequiredString(candidate, 'label', path),
    items: items.map((item, index) => parseRawMenuItem(item, `${path}.items[${index}]`)),
  };
}

/**
 * Valida y normaliza una categoría del menú.
 * @param candidate Valor candidato.
 * @param path Ruta legible de la estructura.
 * @returns Categoría cruda validada.
 */
function parseRawMenuCategory(candidate: unknown, path: string): RawMenuCategory {
  if (!isRecord(candidate)) {
    throw new Error(`Datasource inválido: ${path} debe ser un objeto.`);
  }

  const sections = candidate.secciones;
  if (!Array.isArray(sections)) {
    throw new Error(`Datasource inválido: ${path}.secciones debe ser un arreglo.`);
  }

  return {
    id: readRequiredString(candidate, 'id', path),
    label: readRequiredString(candidate, 'label', path),
    description: readRequiredString(candidate, 'description', path),
    icon: readRequiredString(candidate, 'icon', path),
    secciones: sections.map((section, index) =>
      parseRawMenuSection(section, `${path}.secciones[${index}]`)
    ),
  };
}

/**
 * Valida y normaliza el contenido de un idioma.
 * @param candidate Valor candidato.
 * @param language Idioma actual para trazabilidad de errores.
 * @returns Contenido crudo del idioma validado.
 */
function parseRawHomeContent(candidate: unknown, language: HomeLanguage): RawHomeContent {
  const path = `home.${language}`;

  if (!isRecord(candidate)) {
    throw new Error(`Datasource inválido: ${path} debe ser un objeto.`);
  }

  const menu = candidate.menu;
  if (!Array.isArray(menu)) {
    throw new Error(`Datasource inválido: ${path}.menu debe ser un arreglo.`);
  }

  return {
    restaurantName: readRequiredString(candidate, 'restaurantName', path),
    hero: candidate.hero as HomeContent['hero'],
    intro: candidate.intro as HomeContent['intro'],
    values: candidate.values as HomeContent['values'],
    footer: candidate.footer as HomeContent['footer'],
    menu: menu.map((category, index) =>
      parseRawMenuCategory(category, `${path}.menu[${index}]`)
    ),
  };
}

/**
 * Parsea el datasource completo y garantiza el contrato esperado por idioma.
 * @param source Fuente de datos cruda.
 * @returns Fuente validada y tipada.
 */
export function parseHomeContentDatasource(
  source: unknown
): RawHomeContentByLanguage {
  if (!isRecord(source)) {
    throw new Error('Datasource inválido: la raíz debe ser un objeto con idiomas.');
  }

  return {
    es: parseRawHomeContent(source.es, 'es'),
    en: parseRawHomeContent(source.en, 'en'),
  };
}