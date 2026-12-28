function* geradora1(){
    yield 'Valor1'

    yield 'Valor2'
    
    yield 'Valor3'
}

const g1 = geradora1()
console.log(g1.next().value) //valor1
console.log(g1.next().value) //valor2
console.log(g1.next().value) //valor3

function* geradora2 (){
    let i = 0

    while(true){
        yield i
        i++
    }
}
const g2 = geradora2() 
console.log(g2.next().value) //valor0
console.log(g2.next().value) //valor1
console.log(g2.next().value) //valor2
console.log(g2.next().value) //valor3
console.log(g2.next().value) //valor4
console.log(g2.next().value) //valor5