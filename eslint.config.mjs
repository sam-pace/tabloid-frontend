import { FlatCompat } from "@eslint/eslintrc"

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
})

const eslintConfig = [
  ...compat.config({
    extends: ["next", "prettier"],
    rules: {
      semi: ["error", "never"],
      quotes: ["error", "double"],
      "prefer-arrow-callback": ["error"],
      "prefer-template": ["error"],
      'prettier/prettier': ['error', { semi: false }]
    },
  }),
]
export default eslintConfig
