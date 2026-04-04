module.exports = {
  root: true,
  ignorePatterns: ['.eslintrc.js', 'babel.config.js'],
  extends: [
    '@react-native', // Regras base do React Native
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:prettier/recommended', // Faz o ESLint rodar o Prettier e deve ser o ÚLTIMO
  ],
  plugins: ['react', 'react-native', 'prettier'],
  rules: {
    // Aponta erros de formatação como erros do ESLint
    'prettier/prettier': 'error', 
    
    // Regras específicas e úteis do React Native
    'react-native/no-unused-styles': 'error',
    'react-native/split-platform-components': 'warn',
    'react-native/no-inline-styles': 'warn', // Opcional, mas bom para performance
    'react-native/no-color-literals': 'warn',
    
    // Desliga a obrigatoriedade de importar o React (necessário no React 17+)
    'react/react-in-jsx-scope': 'off', 
    "react/no-unstable-nested-components": "off",
    "react-native/no-color-literals": "off",
    "react-native/no-inline-styles": "off",
    "@typescript-eslint/no-unused-vars": "warn"
  },
  env: {
    'react-native/react-native': true,
  },
};