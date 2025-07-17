import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tsParser from '@typescript-eslint/parser';
import importPlugin from 'eslint-plugin-import';
import tseslint from 'typescript-eslint';

export default defineConfig([
	{
		files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
      sourceType: "module",
			globals: {
				console: true,
				process: true
			}
    },
		plugins: {
			js,
      tseslint,
      import: importPlugin,
		},
		extends: [js.configs.recommended, ...tseslint.configs.recommended],
		rules: {
			"no-console": "off",
			"import/order": "off", // Desactiva el orden por defecto de imports
			"@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
			"@typescript-eslint/consistent-type-definitions": ["error", "type"],
			'semi': ['error', 'always'],
			'quotes': [2, 'single'],
			'indent': [2, 2, { SwitchCase: 1 }],
			'no-continue': 0,
			'space-before-blocks': 2,
			'space-infix-ops': 2,
			'keyword-spacing': [2, { before: true, after: true }],
			'space-before-function-paren': [2, { anonymous: 'always', named: 'never' }],
			'space-in-parens': [2, 'never'],
			'comma-spacing': [2, { before: false, after: true }],
			'object-curly-spacing': [2, 'always'],
			'no-use-before-define': 0,
			'curly': ['error', 'multi-line'],
			'eqeqeq': 'error',
			'no-eval': 'error',
			'prefer-const': 'error',
			'prefer-template': 'error',
			'arrow-spacing': 'error',
			'no-var': 'error',
			'no-undef': 'error',
			'no-empty-function': 'error',
		},
	},
]);
