try{ //tentar
   //console.log(naoexisto)
}
catch(err){
 console.log('variavel "nao existo" nao existe.')
 //console.log(err) //vai exibir o erro no  console //ReferenceError: naoexisto is not defined......
}

function somar(x,y){
    if(typeof x !== 'number' || typeof y !== 'number'){
        throw('x e y precisam ser numbers')
        
    }
    return x + y
}
//console.log(somar(10,10))
//console.log(somar("nao soma", 'aaojo')) //throw('x e y precisam ser numbers')

try{
   // console.log(a)
    console.log(somar(10999,1000))
    console.log(somar("b", 'a'))
}
catch(error2){
     console.log(error2)
}
finally{
    console.log('finally: eu sempre sou executado')
}