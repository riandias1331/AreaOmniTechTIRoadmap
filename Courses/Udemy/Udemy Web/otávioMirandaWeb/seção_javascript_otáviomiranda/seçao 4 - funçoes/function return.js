function criaPessoa(nome, sobrenome){
    return {nome, sobrenome}
}
const p1 = criaPessoa("Rian", 'Dias')
console.log(p1)
console.log(typeof(p1)) //object


function criarMultiplicador (multiplicador){
    return function(n){
        return n * multiplicador
    }
}
const duplica = criarMultiplicador(2)
const triplica = criarMultiplicador(3)
const quadriplica = criarMultiplicador(4)

console.log(duplica(2))
console.log(triplica(2))
console.log(quadriplica(2))