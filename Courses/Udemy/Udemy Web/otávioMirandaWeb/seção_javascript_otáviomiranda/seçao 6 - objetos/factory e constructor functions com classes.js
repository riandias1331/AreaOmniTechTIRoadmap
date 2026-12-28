//factory functions = 

function criaPessoa(nome, sobrenome){
    return{
        nome,
        sobrenome,
        nomeCompleto(){
            return `${this.nome} ${this.sobrenome}`
        }
    }
}

const p1 = criaPessoa('Rian', 'Dias')
console.log(p1.nomeCompleto())



//constructor functions = new + letra maiuscula

function Pessoa(nome, sobrenome){
    this.nome = nome
    this.sobrenome = sobrenome
}
const p2 = new Pessoa('Lucas', 'Dias')
console.log(p2)