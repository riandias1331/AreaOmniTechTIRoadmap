// for classico
///    i = index
for (let i = 0; i <= 5; i++){
     //console.log(i)
     console.log(`linha ${i}`)
}
console.log('acabou')
for(let i = 5;i>=0;i--){
    console.log(`linha ${i}`)
}
console.log('acabou')
for (let p = 0; p<= 10; p++){
     const par = p % 2 == 0 ? 'par' : 'impar'
     console.log(p, par)
}
const frutas = ['maça', 'banana', 'uva', 'morango', 'goiaba', 'laranja', 'abacaxi', 'manga']
for(let i = 0;i<frutas.length;i++){
    //console.log(`'For fruit JavaScript' ${i}`)
    console.log(i) // 0, 1, 2, 3, 4, 5, 6, 7
}
////////////////////////////////////////////////////////////////////////////////////////////
//for mais moderno

for (let r = 0;r <= 15;r++){
     if(r == 8){
        console.log('pulou o 8')
        continue //pulou o 8
     } 
     if(r == 10){
        console.log('acabou no 10 e nao no 15')
        break //parou no 10
     }

     console.log('r', r)
}


