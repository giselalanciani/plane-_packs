import es from './home-content.es.json';
import en from './home-content.en.json';
import { parseHomeContentDatasource } from './home-content.schema';

/**
 * Datasource encapsulado del contenido Home por idioma.
 */
const homeContentDatasource = parseHomeContentDatasource({ es, en });

export default homeContentDatasource;
