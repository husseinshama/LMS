const js = require('@eslint/js');
const globals = require('globals');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
    rules: {
      'no-console': 'warn',
      'prefer-destructuring': ['error', { object: true, array: false }],
      'no-unused-vars': [
        'error',
        { argsIgnorePattern: 'req|res|next|val|err' },
      ],
    },
  },
  eslintPluginPrettierRecommended,
];
