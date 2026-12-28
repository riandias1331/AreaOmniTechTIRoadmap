/**
Funçao construtora -> objetos
Letra maiscula + new
 */

function Pessoa(nome, sobrenome){
    this.nome = nome
    this.sobrenome = sobrenome

    this.metodo = function(){
        console.log(this.nome + ': esta falando //metodo')
    }
}

const p1 = new Pessoa ('Rian', 'Dias')
const p2 = new Pessoa ('ian', 'Dias')

console.log(p1.nome)
p2.metodo()