//O método splice é uma das maneiras mais úteis de manipular arrays em JavaScript. 
//Ele permite remover ou adicionar elementos em uma posição específica de um array

//                -5        -4       -3     -2      -1         -0
//                0         1       2       3       4          5
const nomes = ['neymar', 'joao', 'kevin', 'ana', 'luiza',  'carlos'] 

//splice(indice, delete, elemento1, elemento2, elemento3)

//const removidos = nomes.splice(3, 5) // 3 ao 5
//console.log(nomes, removidos)


// simulaçao POP()
nomes.splice(3,1)// 3 = indice, 1 = elemento //(ana)//['neymar','joao','kevin','luiza', 'carlos']
const removidosPOP = nomes.splice(-2, Number.MAX_VALUE) // remove ate o final javaScript
const removidosPOP2 = nomes.splice(3, 1, 'Rian')// [ 'neymar', 'joao', 'kevin', 'Rian' ][]
console.log(nomes)



//simulaçao shift

const nomes2 = ['aaaa','neymar', 'joao', 'kevin', 'ana', 'luiza',  'carlos']
const removidosShift = nomes2.splice(0, 1)
console.log(nomes2, removidosShift)//['neymar','joao','kevin','ana','luiza','carlos']// removeu: ['aaaa']


//simular push

nomes.splice(4, 0, 'Adcionei fim') // adciona nom fim do array
console.log(nomes)


//simular unshift

nomes.splice(0, 0, 'Adcionei começo') // adciona no começo do array
console.log(nomes)