class Fila {
    constructor() {
        this.itens = [];
    }

    // Adiciona um elemento ao final da fila
    enfileirar(elemento) {
        this.itens.push(elemento);
    }

    // Remove e retorna o primeiro elemento da fila
    desenfileirar() {
        if (this.estaVazia()) return undefined;
        return this.itens.shift();
    }

    // Retorna o primeiro elemento sem remover
    frente() {
        if (this.estaVazia()) return undefined;
        return this.itens[0];
    }

    // Verifica se a fila está vazia
    estaVazia() {
        return this.itens.length === 0;
    }

    // Retorna o tamanho da fila
    tamanho() {
        return this.itens.length;
    }

    // Limpa a fila
    limpar() {
        this.itens = [];
    }

    // Retorna uma representação da fila
    toString() {
        return this.itens.join(', ');
    }
}

// Exemplo de uso
const fila = new Fila();
fila.enfileirar('A');
fila.enfileirar('B');
fila.enfileirar('C');
console.log(fila.toString()); // A, B, C
console.log(fila.desenfileirar()); // A
console.log(fila.frente()); // B
console.log(fila.tamanho()); // 2