const array = [1,2,3,4,5,6,7,8,9]

// primeira tentativa // effetiva mas nao recomendada

try{
    array.forEach((number) => {
        console.log('"numero:"', number)
        if (number === 3){
            throw new Error('ops! parando o loop.');
        }
    })
} catch (error){
    console.log('error capturado:', error.message)
}



