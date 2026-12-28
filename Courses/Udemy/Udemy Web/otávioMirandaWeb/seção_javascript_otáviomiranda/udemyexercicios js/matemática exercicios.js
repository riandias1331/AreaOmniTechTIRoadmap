// fatoriais
    function factorial(n){
        if(n == 0) return 1
        return n * factorial(n - 1)
        //Explicação:Usamos a recursão, multiplicando o número atual por factorial(n-1) até n ser 0.
    }

    console.log(factorial(5)) // 5.4.3.2.1 = 120

// numeros primos ou compostos
    const exibirNumerosPrimos = (n) => {
        for(let numero = 2; numero <= n; numero++){ // começa por 2 para descartar o 1
            if (NumeroPrimo(numero)) console.log(numero)  
            }   
        }
        const NumeroPrimo = (numero) =>{
            for(let divisor = 2; divisor < numero; divisor++){
                if(numero % divisor === 0){
                    return false
                }
            }
            return true
        }
        
    exibirNumerosPrimos(13)
    
        