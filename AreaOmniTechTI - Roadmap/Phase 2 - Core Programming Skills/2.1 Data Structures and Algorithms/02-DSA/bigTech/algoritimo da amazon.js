/* - numero de passos para reduzir numero a zero ->



exemplos = 
input num = 14 é par; divide por 2 e obtenha 7
7 é impar; subtraia 1 e obtenha 6; 
6 é par; divida por 2 e obtenha 3
3 é impar; subtraia 1 e obtenha 2
2 é par; divida por 2 e obtenha 1
1 é impar; subtraia 1 e obtenha 0

*/

/**
 * @param {number} num
 * @return {number}
 * 
 */

var numberOfSteps = (num) => {
    let steps = 0

    while (num > 0){
        if(num % 2 === 0){
            num /= num / 2
        } else{
            num -= 1
        }

        steps ++
    }

    return steps 
}

