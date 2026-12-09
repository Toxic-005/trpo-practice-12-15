import eslint from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  eslint.configs.recommended,
  ...vue.configs['flat/essential'],
  { files: ['src/**/*.{js,vue}'], languageOptions: { globals: globals.browser } },
  { files: ['test/**/*.js', 'scripts/**/*.mjs'], languageOptions: { globals: globals.node } },
]
