/**
 * Setup global de Jest para el entorno jsdom.
 * Polyfill de TextEncoder/TextDecoder requerido por react-router-dom.
 */
const { TextEncoder, TextDecoder } = require('util');

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
