const babelParser = require('@babel/eslint-parser');
const js = require('@eslint/js');
const prettier = require('eslint-config-prettier');
const jsxA11y = require('eslint-plugin-jsx-a11y');
const react = require('eslint-plugin-react');
const globals = require('globals');

module.exports = [
  { ignores: ['build/', '.docusaurus/', 'node_modules/', 'static/'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
  prettier,
  {
    files: ['**/*.{js,jsx}'],

    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: { configFile: false, parserOpts: { plugins: ['jsx'] } },
      },
      globals: { ...globals.browser, ...globals.node },
    },
    settings: { react: { version: '19.3' } },
    rules: {
      'react/prop-types': 'warn',
    },
  },
];
