const fs = require('fs');

// Streams em Node.js permitem ler e escrever dados de forma eficiente, processando pedaços (chunks) ao invés de tudo de uma vez.
// Existem 4 tipos principais: Readable, Writable, Duplex (leitura e escrita), e Transform (modifica dados enquanto lê/escreve).


// Exemplo: Lendo um arquivo usando streams (Readable Stream)
const readableStream = fs.createReadStream('input.txt', { encoding: 'utf8' });

readableStream.on('data', (chunk) => {
    console.log('Recebido chunk:', chunk);
});

readableStream.on('end', () => {
    console.log('Leitura finalizada.');
});

// Exemplo: Escrevendo em um arquivo usando streams (Writable Stream)
const writableStream = fs.createWriteStream('output.txt');

writableStream.write('Primeira linha\n');
writableStream.write('Segunda linha\n');
writableStream.end('Finalizando escrita\n');

// Exemplo: Pipe - conecta leitura e escrita (copia arquivo)
const source = fs.createReadStream('input.txt');
const destination = fs.createWriteStream('output_copy.txt');
source.pipe(destination);

// Explicação:
// - Streams são eficientes para arquivos grandes, pois não carregam tudo na memória.
// - Eventos comuns: 'data' (quando chega um chunk), 'end' (quando termina), 'error' (em caso de erro).
// - O método .pipe() conecta streams de leitura e escrita, facilitando operações como cópia de arquivos.