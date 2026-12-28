//Promises -. 
//é um objeto retornado para o qual você adiciona callbacks,
// em vez de passar callbacks para uma função.

// olhar  a aula de function callbacks
function rand(min, max){
    min *= 1000
    max *= 1000
    return Math.floor(Math.random() * (max - min) + min)
}

function esperaAi(msg, tempo)   {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            
            resolve(resolve)
        }, tempo)
    })
}

esperaAi('Frase', rand(1, 3))
   .then(resposta => {
    console.log(resposta)
    return esperaAi('Frase2', rand(1, 3))
   })
   .then(resposta => {
    console.log(resposta)
   } )
   .catch()

