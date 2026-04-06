/**
 * Preset base de Jest para todos los proyectos del workspace.
 * Usa babel-jest como transformer en lugar del ts-jest por defecto de @nx/jest.
 */
module.exports = {
  testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
  resolver: '@nx/jest/plugins/resolver',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'mjs', 'html'],
  coverageReporters: ['html'],
  testEnvironmentOptions: {
    customExportConditions: ['node', 'require', 'default'],
  },
};
