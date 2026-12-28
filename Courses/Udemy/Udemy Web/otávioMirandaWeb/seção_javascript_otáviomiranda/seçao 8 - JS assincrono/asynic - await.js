 /**
  * async e await são recursos introduzidos no ECMAScript 2017 que facilitam o trabalho com Promises em JavaScript, 
  * tornando o código assíncrono mais legível e fácil de escrever.
  */
 
 function rand(min = 0, max = 3){
    min *= 1000
    max *= 1000
    return Math.floor(Math.random() * (max - min) + min)
}

function esperaAi(msg, tempo){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if(typeof msg !== 'string'){
                reject('Cai no erro')
                return
            }
            resolve(msg.toUpperCase() + 'Passei na promise')
            return
        }, tempo)
    })
}

async function executa(){
    const fase1 =  await esperaAi('fase1', rand())
    console.log(fase1)

    const fase2 =  await esperaAi('fase2', rand())
    console.log(fase2)

    const fase3 =  await esperaAi('fase3', rand())
    console.log(fase3)

    console.log('terminamos na fase', fase3)
}

executa()

// esperaAi('fase1', rand(1, 3))
//     .then(valor => {
//         console.log(valor)
//         return esperaAi('fase2', rand()) 
//     })
//     .then(fase => {
//         console.log(fase)
//         return esperaAi('fase3', rand()) 
//     })
//     .then(fase => {
//         console.log(fase)
//     })
//     .catch(e => console.log(e))

