function criarPessoa(nome, sobrenome) {
    const pessoaPrototype = {
        nome,
        sobrenome,
        falar(){
             console.log(`${this.nome} ${this.sobrenome} esta falando`)
        }
    }

    return Object.create(pessoaPrototype, {
        nome: {value: nome},
        sobrenome: {value: sobrenome}
    })
}
const p1 = new criarPessoa('luiz', 'dias')
console.log(p1)