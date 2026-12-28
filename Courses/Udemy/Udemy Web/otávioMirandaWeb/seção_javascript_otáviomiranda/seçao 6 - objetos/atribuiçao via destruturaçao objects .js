const pessoa  = {
    nome: 'Rian',
    sobrenome: 'Dias',
    idade:  18,
    endereço: {
        rua: '',
        numero: 225
    }
}
const nome2 = pessoa.nome
console.log(nome2)

//atribuiçao via destruturaçao

const {nome, sobrenome, carro = 'carro nao tem no array'} = pessoa
console.log(`${nome} ${sobrenome}, ${carro}`)

const {
    endereço: {rua: r = 'sao sebastiao', numero}, endereço
} = pessoa
console.log(endereço, r, numero)

