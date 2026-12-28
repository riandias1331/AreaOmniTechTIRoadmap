class pessoa{
    nome;
    jogador = true;
    alpha = true;
}
//indentificar
let Pessoa1 = new pessoa()


//criar
class CriarPessoa{
    constructor(nome, sobrenome){ //iniciar a propriedade da classe com valores personalizados
         this.nome = nome
         this.sobrenome = sobrenome
    }
    falar(){
        console.log(`${this.nome} ${this.sobrenome}esta falando`)
    }
}

const p1 = new CriarPessoa('Rian', 'Dias')
console.log(p1)