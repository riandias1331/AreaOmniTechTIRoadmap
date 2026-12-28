setInterval (function(n)  {
    n = 'Rian'
    console.log(n)
 }, 1000)

function mostrarHora(){
    let date = new Date() 
    
    return date.toLocaleTimeString('pt-br', {
        hour12: false
    })
}

function funçaoDoSetInterval(){
     console.log(mostrarHora())
}

// setInterval(function() {
//     console.log(mostrarHora())
// }, 1000);


const timeEvent =  setInterval(function() {
    console.log(mostrarHora())
}, 1000);


///so executa 1 vez
setTimeout(function() {
    clearInterval(timeEvent)
}, 1000);