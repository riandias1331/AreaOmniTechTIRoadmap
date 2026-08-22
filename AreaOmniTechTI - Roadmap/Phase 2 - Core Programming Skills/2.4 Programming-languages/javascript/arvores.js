// Implementação básica de uma Árvore Binária em JavaScript

class Node {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}

class ArvoreBinaria {
    constructor() {
        this.raiz = null;
    }

    inserir(valor) {
        const novoNo = new Node(valor);
        if (this.raiz === null) {
            this.raiz = novoNo;
        } else {
            this._inserirNo(this.raiz, novoNo);
        }
    }

    _inserirNo(no, novoNo) {
        if (novoNo.valor < no.valor) {
            if (no.esquerda === null) {
                no.esquerda = novoNo;
            } else {
                this._inserirNo(no.esquerda, novoNo);
            }
        } else {
            if (no.direita === null) {
                no.direita = novoNo;
            } else {
                this._inserirNo(no.direita, novoNo);
            }
        }
    }

    // Percurso em ordem (in-order)
    emOrdem(no = this.raiz, callback = console.log) {
        if (no !== null) {
            this.emOrdem(no.esquerda, callback);
            callback(no.valor);
            this.emOrdem(no.direita, callback);
        }
    }
}

// Exemplo de uso:
const arvore = new ArvoreBinaria();
arvore.inserir(8);
arvore.inserir(3);
arvore.inserir(10);
arvore.inserir(1);
arvore.inserir(6);
arvore.inserir(14);

arvore.emOrdem(); // Saída: 1 3 6 8 10 14