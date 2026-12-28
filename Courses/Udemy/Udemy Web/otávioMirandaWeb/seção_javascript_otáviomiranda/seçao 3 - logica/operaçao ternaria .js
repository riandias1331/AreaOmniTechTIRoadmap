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
    

/////////////////////

const nivelUsuario = pontuaçao >= 75 ? 'Aluno Passou' : 'Bomba, Usuario reprovou'

for (let p = 0; p<= 10; p++){
    const par = p % 2 == 0 ? 'par' : 'impar'
    console.log(p, par)
}


