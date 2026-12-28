const fs = require('fs');
const path = require('path');
const caminhoArquivo = path.resolve(__dirname, '..', 'teste.json');
console.log(caminhoArquivo)

const pessoas = [
    { nome: 'Rian' },
    { nome: 'Rei' },
    { nome: 'Ilza' },
    { nome: 'ian' }
];

const json1 = JSON.stringify(pessoas);

fs.writeFile(caminhoArquivo, json1, { flag: 'w' }, (err) => {
    if (err) {
        console.error('Erro ao escrever o arquivo:', err);
        return;
    }
    console.log('Arquivo gravado com sucesso.');
});
