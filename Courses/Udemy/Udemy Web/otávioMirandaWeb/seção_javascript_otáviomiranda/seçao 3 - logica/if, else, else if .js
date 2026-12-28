/*
if - pode ser usada sozinho
else - precisa de um if antes / so pode ter 1
else if - pode ter varios
*/

let valor = '10'
if (typeof valor !== 'number'){
    console.log(typeof(valor))
}else{
    console.log('number')
}

const hora = 23
    //hora = 10
    if (hora <= 12 && hora >= 1){
        console.log('bom dia') // 1 as 12
    }
    else if (hora >= 12 && hora <= 18){
        console.log('boa tarde') // 12 as 17:59
    }
    else if (hora >= 18.1 && hora <= 24){
        console.log('boa noite') // 18 as 24
    }
    else{
        console.log('olá') // 0
    }


    const pontuaçao = 20

    if(pontuaçao > 75){
        console.log('Passou de ano')
    }
    else if(pontuaçao < 75 && pontuaçao > 45 ){
        console.log('recuperaçao')
    }
    else{
        console.log('Bomba')
    }
    
    

    //////////////


