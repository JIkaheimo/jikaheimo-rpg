module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.app.json',
    tsconfigRootDir: __dirname
  },
  env: {
    browser: true,
    es2022: true,
    node: true
  },
  extends: ['standard-with-typescript'],
  ignorePatterns: ['dist', 'node_modules']
}
