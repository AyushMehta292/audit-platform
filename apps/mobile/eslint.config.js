import baseConfig from '@audit/config/eslint.config.js';

export default [
  ...baseConfig,
  {
    ignores: ['.expo/**'],
  },
];
