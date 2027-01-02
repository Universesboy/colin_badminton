import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';

// Replaces the lint that react-scripts used to run during the build.
export default [
  { ignores: ['build/', 'node_modules/'] },
  {
    files: ['src/**/*.{js,jsx,mjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...js.configs.recommended.rules,
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // JSX usage is invisible to no-unused-vars without eslint-plugin-react
      'no-unused-vars': ['warn', { varsIgnorePattern: '^[A-Z]', argsIgnorePattern: '^[A-Z]', caughtErrors: 'none' }],
    },
  },
];
