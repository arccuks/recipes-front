import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    // Global ignores - applies to all configs
    ignores: ['dist/**', 'node_modules/**', '*.config.js', '*.config.ts']
  },
  // Base JavaScript configuration
  js.configs.recommended,
  // TypeScript configurations
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        ...globals.browser,
        ...globals.es2020
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh
    },
    rules: {
      // React Hooks rules
      ...reactHooks.configs.recommended.rules,

      // React Refresh rules
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ],

      // Custom rules for production-grade code
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true
        }
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-empty-function': 'off', // Allow empty default implementations
      '@typescript-eslint/no-empty-object-type': 'off', // Allow empty interfaces for props

      // Code quality rules
      'no-console': 'warn',
      'no-debugger': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'no-useless-catch': 'warn',
      'no-case-declarations': 'error',
      'no-empty-pattern': 'error'
    }
  },
  {
    // Specific configuration for TypeScript files
    files: ['**/*.{ts,tsx}'],
    rules: {
      // Stricter TypeScript rules for production code
      '@typescript-eslint/no-explicit-any': 'error'
    }
  },
  {
    // Configuration for test files (if you add tests later)
    files: ['**/*.test.{js,jsx,ts,tsx}', '**/*.spec.{js,jsx,ts,tsx}'],
    rules: {
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off'
    }
  }
);