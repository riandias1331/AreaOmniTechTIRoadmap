module.exports = {
  testEnvironment: 'node',
  // O padrão de busca de testes foi ajustado para focar em arquivos .js,
  // já que você não está usando TypeScript neste projeto.
  testMatch: ['**/__tests__/**/*.js'],
  transform: {
    // Esta configuração diz ao Jest para usar o Babel para transpilar
    // seus arquivos JavaScript, permitindo o uso de 'import'/'export'.
    '^.+\\.js$': 'babel-jest',
  },
};