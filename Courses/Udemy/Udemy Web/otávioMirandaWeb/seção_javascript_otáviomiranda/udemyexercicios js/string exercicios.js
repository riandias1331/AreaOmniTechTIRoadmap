// inverter uma string

    function revertString(str){
        return str.split('').reverse().join('')
    }

    // Explicação:
    // split('') converte a string em um array de caracteres.
    // reverse() inverte o array.
    // join('') junta os caracteres novamente em uma string.
    console.log(revertString('rian'))


//palíndromo://arara, 652562 :Palíndromo é uma palavra, frase ou número que permanece igual quando lida de trás para diant
    function isPalindrome(str) {
        const cleanedStr = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
        const reversedStr = cleanedStr.split('').reverse().join('');
        return cleanedStr === reversedStr;

        // replace(/[^A-Za-z0-9]/g, '') remove todos os caracteres não alfanuméricos.
        // toLowerCase() converte a string para minúsculas.
        // Verificamos se a string limpa é igual à sua versão invertida.
    }

    console.log(isPalindrome("A man, a plan, a canal: Panama")); // true


// contar carcteres
    function contCaracters (str, char){
        return str.split(char).length -1
    }
    console.log(contCaracters('Hello World!', 'H')) // 1

//validar email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
        // A expressão regular verifica se o email tem o formato correto com um @ e um domínio válido.
    }
    
    console.log(validateEmail("example@test.com")); // true
    console.log(validateEmail("exampletestcom")); // flase
    