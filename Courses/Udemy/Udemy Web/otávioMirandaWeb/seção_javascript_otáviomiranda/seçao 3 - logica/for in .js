//for in
let carros = ['laferrari', 'veneno']
for (let c in carros){
    console.log('carros',carros, c)
}

const pessoa = {
    nome: 'rian',
    idade: 18
}
for (let chaves in pessoa){
    console.log(chaves)
}

const numeros = [1,2,3,4,5,6,7,8,9,10]


for (let numero in numeros){
    if(numero == 2){
        continue //pulou o 2
    }
    if(numero == 6){
        break //parou quando chegou no 2
    }
    
    console.log('numeros', numero)
}