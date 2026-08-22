// enums

// const small = 1
// const medium = 2
// const large = 3

//PascalCase
enum Size { small = 1, medium = 2, large = 3 }

let mySize: number = Size.large
console.log(mySize); // 3


//Udemy - Otávio Miranda
        // English: Enums in TypeScript
        // Enums allow you to define a set of named constants. They make your code more readable and intent-revealing.
        // Os enums permitem que você defina um conjunto de constantes nomeadas. Eles tornam seu código mais legível e fácil de entender.

        enum Direction { // em maisculo por convenção
            Up,
            Down,
            Left,
            Right,
        }

        let move: Direction = Direction.Up;
        console.log(move); // Output: 0

        // You can also assign custom values
        enum Status {
            Success = 200,
            NotFound = 404,
            ServerError = 500,
        }

        let response: Status = Status.NotFound;
        console.log(response); // Output: 404

        // Português: Enums no TypeScript
        // Enums permitem definir um conjunto de constantes nomeadas. Eles tornam o código mais legível e fácil de entender.

        enum DiaDaSemana {
            Segunda,
            Terca,
            Quarta,
            Quinta,
            Sexta,
            Sabado,
            Domingo,
        }

        let hoje: DiaDaSemana = DiaDaSemana.Quarta;
        console.log(hoje); // Saída: 2

        // Também é possível atribuir valores personalizados
        enum Meses {
            Janeiro = 1,
            Fevereiro,
            Marco,
            Abril,
        }

        let mesAtual: Meses = Meses.Fevereiro;
        console.log(mesAtual); // Saída: 2


        //

        enum colors {
            vermelho = 'vermelho',
            azul = 'azul',
            rosa = 10,
            verde = 20,
        }

        // console.log(colors)
        console.log(colors.vermelho); // Saída: vermelho

        function escolheCpr(color: colors) {
            console.log(`A cor escolhida é: ${color}`);
        }