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
      "react/react-in-jsx-scope": "off",
    },
    ignorePatterns: [".next/"],
  }),
]
export default eslintConfig
