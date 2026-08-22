// if, else e else if

    let idade = 20;
    let temCarteira = true;

    if (idade >= 18) {
        if (temCarteira) {
            console.log("Você pode dirigir.");
        } else {
            console.log("Você precisa de uma carteira de motorista.");
        }
    } else {
        console.log("Você é menor de idade e não pode dirigir.");
    }
    let nota = 85;
    
    //

    if (nota >= 90) {
        console.log("Conceito A");
    } else if (nota >= 80) {
        console.log("Conceito B");
    } else if (nota >= 70) {
        console.log("Conceito C");
    } else {
        console.log("Conceito D");
    }

    //

    let hora = 10;

    if (hora < 12) {
        console.log("Bom dia!");
    } else if (hora < 18) {
        console.log("Boa tarde!");
    } else {
        console.log("Boa noite!");
    }





// switch, case
    let operador = '+-*/'
    let num1 = 1
    let num2 = 2
    switch (operador) {
        case '+':
            resultado = num1 + num2
            console.log(resultado)
            break;

        default:
            break;
    }

    //
    let dia = "segunda-feira";

    switch (dia) {
        case "segunda-feira":
            console.log("Início da semana.");
            break;
        case "quarta-feira":
            console.log("Meio da semana.");
            break;
        case "sexta-feira":
            console.log("Final da semana.");
            break;
        default:
            console.log("Dia não reconhecido.");
    }
    
    let key = 100;
    switch (true) {
        case (key > 10):
            console.log('aa');
            break;

        default:
            // Código para o caso padrão, se necessário
            break;
    }





// ternário =  Forma concisa de escrever if-else
    let temperatura = 18;
    let clima = (temperatura > 20) ? "Quente" : "Frio";
    console.log(clima);
    //
    const nivelUsuario = pontuaçao >= 75 ? 'Aluno Passou' : 'Bomba, Usuario reprovou'
     