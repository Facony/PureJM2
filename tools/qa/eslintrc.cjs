module.exports = {
  root: true,
  parser: "babel-eslint",
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  env: {
    es2021: true,
    browser: true,
  },
  globals: {
    __DEV__: "readonly",
    global: "readonly",
    process: "readonly",
  },
  plugins: ["react", "react-hooks"],
  settings: {
    react: {
      version: "16.13.1",
    },
  },
  rules: {
    "no-unused-vars": [
      "error",
      {
        args: "after-used",
        argsIgnorePattern: "^(g|r|i|a|m|e|d)$",
        varsIgnorePattern: "^__module_\\d+__$",
        caughtErrors: "none",
      },
    ],
    "no-undef": "error",
    "no-implicit-globals": "error",
    "no-unreachable": "error",
    "no-dupe-keys": "error",
    "no-redeclare": "error",
    "no-constant-condition": "warn",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    "react/no-direct-mutation-state": "warn",
  },
};