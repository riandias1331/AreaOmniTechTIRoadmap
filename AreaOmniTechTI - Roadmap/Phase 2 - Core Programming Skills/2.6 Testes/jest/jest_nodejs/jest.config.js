module.exports = {
    testEnvironment: "node",
    testMatch: ["**/__tests__/**/*.+(ts|tsx|js)"],
    // transform: {
    //   "^.+\\.(ts|tsx)$": "ts-jest",
    // },
}

//

export default {
  preset: '@shelf/jest-mongodb',
  testEnvironment: 'node',
  transform: {
    '^.+\\.js$': 'babel-jest' // Transforma arquivos .js com Babel para suportar ES Modules
  },
  moduleFileExtensions: ['js', 'json'],
  setupFilesAfterEnv: ['./jest.setup.js'] // Arquivo opcional para configurações adicionais
};

// criar um script package.josn para charmar o jest

tete: "jest"
tete: "jest --passWithNoTests"


// Babel

// {
//   "presets": [
//     [
//       "@babel/preset-env",
//       {
//         "targets": {
//           "node": "current"
//         }
//       }
//     ]
//   ]
// }