//                    0 ao           5
const numeros = [1000, 2000, 3000, 4000, 5000, 6000]
const [um, , tres, , quatro, ,seis] = numeros
const [primeiroNumero, segundoNumero,  ...resto] = numeros

console.log(um, tres, quatro, seis)
console.log(primeiroNumero, segundoNumero)
console.log(resto)






const numerosArray = [
//         0                1
//    0    1    2      0    1    2
    [111, 222, 333], [444, 555, 666]
]

console.log(numerosArray[0], numerosArray[1])
console.log(numerosArray[0][1]) // 222
const [lista1, lista2] = numerosArray
console.log(lista1)