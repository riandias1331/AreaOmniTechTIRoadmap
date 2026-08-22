class Pilha {
    constructor() {
        this.itens = [];
    }

    // Adiciona um elemento ao topo da pilha
    empilhar(elemento) {
        this.itens.push(elemento);
    }

    // Remove e retorna o elemento do topo da pilha
    desempilhar() {
        if (this.estaVazia()) {
            return null;
        }
        return this.itens.pop();
    }

    // Retorna o elemento do topo sem remover
    topo() {
        if (this.estaVazia()) {
            return null;
        }
        return this.itens[this.itens.length - 1];
    }

    // Verifica se a pilha está vazia
    estaVazia() {
        return this.itens.length === 0;
    }

    // Retorna o tamanho da pilha
    tamanho() {
        return this.itens.length;
    }

    // Esvazia a pilha
    limpar() {
        this.itens = [];
    }

    // Retorna uma representação em string da pilha
    toString() {
        return this.itens.join(', ');
    }
}

// Exemplo de uso
const pilha = new Pilha();
pilha.empilhar(10);
pilha.empilhar(20);
pilha.empilhar(30);
console.log(pilha.toString()); // 10, 20, 30
console.log(pilha.topo());     // 30
console.log(pilha.desempilhar()); // 30
console.log(pilha.toString()); // 10, 20