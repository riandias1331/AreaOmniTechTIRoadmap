// Dado um número inteiro x, retorne truese xfor um palíndromo
// , e falsecaso contrário .
// Exemplo 1:
// Entrada: x = 121
//  Saída: verdadeiro
//  Explicação: 121 é lido como 121 da esquerda para a direita e da direita para a esquerda.
// Exemplo 2:

// Entrada: x = -121
//  Saída: falso
//  Explicação: Da esquerda para a direita, lê -121. Da direita para a esquerda, torna-se 121-. Portanto não é um palíndromo.
// Exemplo 3:

// Entrada: x = 10
//  Saída: falso
//  Explicação: Lê 01 da direita para a esquerda. Portanto não é um palíndromo.
 

// Restrições:

// -231 <= x <= 231 - 1
 
// Acompanhamento: Você poderia resolver sem converter o número inteiro em uma string?


/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    if(x < 0){ 
        return false // assume que e um numero negativo
    }

    let xstring = x.toString() // transformou em string
    let a = 0 // ponteiro //
    let b = xstring.length - 1 // ponteiro //


    while(a < b){ // continua
        if(xstring[a] != xstring[b]){    // 
            return false
        }
        a++
        b--
    }
    return true
};