//dentro funçao = escopo local
//fora funçao = escopo global
function somar(x, y){
    return  x + y
}
console.log(somar(20, 10))

function dia(hora){
    //hora = 10
    if (hora <= 12 && hora >= 1){
        console.log('bom dia')
    }
    if (hora >= 12 && hora <= 18){
        console.log('boa tarde')
    }
    if (hora >= 18.1 && hora <= 24){
        console.log('boa tarde')
    }
}
dia(17)

function saudacao(){
    return `bom dia ${'Rian!'}`
}
const darSudaçao = saudacao()
console.log(darSudaçao)

const raiz = function(n){
    return n ** 0.5 //raiz quadrada
}
console.log(81)