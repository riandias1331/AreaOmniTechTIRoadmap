// Não Retorna um Novo Array: Diferente dos métodos map, filter e reduce, o forEach não retorna um novo array. Seu propósito principal é executar uma função para cada item do array.
// Não Interrompe a Iteração: Você não pode interromper a iteração com forEach (por exemplo, com break ou return). Se precisar de controle mais avançado sobre a iteração, considere usar loops tradicionais como for, for...of ou métodos como some e every.
// Comparação com Laços de Repetição
// forEach vs. for: for permite maior controle sobre a iteração, como interrupção e modificação do índice. forEach é mais conciso e expressivo, mas não oferece o mesmo nível de controle.

// forEach vs. while: while e do...while oferecem controle total sobre a condição de término e a manipulação do índice de iteração. forEach é mais simples quando o objetivo é aplicar uma função a todos os itens de um array.

//
    const array = [
        30,
        20,
        'AAA',
        1.2
    ]

    array.forEach((number) => {
        console.log(number)
    })

//

    const numbers = [1, 2, 3, 4, 5];

    numbers.forEach(function(number) {
        console.log(number);
    });


//


    const people = [
        { name: 'Alice', age: 30 },
        { name: 'Bob', age: 25 },
        { name: 'Charlie', age: 35 }
    ];

    people.forEach(function(person) {
        console.log(`${person.name} is ${person.age} years old`);
    });

//

    const fruits = ['apple', 'banana', 'cherry'];

    fruits.forEach(fruit => {
        console.log(fruit);
    });

// stop forEach

    const array2 = [1,2,3,4,5,6,7,8,9]

    // primeira tentativa // effetiva mas nao recomendada

    try{
        array2.forEach((number) => {
            console.log('"numero:"', number)
            if (number === 3){
                throw new Error('ops! parando o loop.');
            }
        })
    } catch (error){
        console.log('error capturado:', error.message)
    }



