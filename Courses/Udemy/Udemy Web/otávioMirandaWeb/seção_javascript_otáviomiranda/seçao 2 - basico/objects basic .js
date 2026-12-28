const pessoa = {
    nome: 'Rian',
    sobrenome: 'Dias',
    idade: 18,
    altura: 1.75,
}

function criarPessoa(nome, sobrenome, idade){
    // return {nome, sobrenome, idade} // mais rapido
   return {
    nome: nome,
    sobrenome: sobrenome,
    idade: idade,
   }
}
const pessoaOne = criarPessoa('Rian', 'Dias', 19)
console.log(pessoaOne)


const pessoa2 = {
    nome: 'lucas',
    sobrenome: 'moura',
    idade: 18,

    fala(){
                       //lucas
        console.log(`${this.nome} ${this.sobrenome}, esta falando hellow, world!`)
    },

}
pessoa2.fala()