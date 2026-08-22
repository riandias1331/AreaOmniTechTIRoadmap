// for
    // for classico 
    for(let i = 0; i < 20; i++){
        if(i == 5){
            continue
        }
        if(i == 10){
            break    
        }
        console.log(i, 'for')
    }

    // for in

        const cores = ['azul', 'preto', 'branco', 'verde'];

        for (const cor of cores) {
            console.log(cor, 'forIn');
        }

        const objeto = {
            nome: 'Alice',
            idade: 30,
            cidade: 'São Paulo'
        };
        
        console.log('Exemplo com for...in:');
        for (const chave in objeto) {
            console.log(`${chave}: ${objeto[chave]}`);
        }
     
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

        const numeros3 = [1,2,3,4,5,6,7,8,9,10]


        for (let numero in numeros3){
            if(numero == 2){
                continue //pulou o 2
            }
            if(numero == 6){
                break //parou quando chegou no 2
            }
            
            console.log('numeros', numero)
        }
            

    // for of
        const frutas = ['maçã', 'banana', 'laranja'];

        for (const fruta of frutas) {
            console.log(fruta, 'forOf');
        }

        const numeros = [1, 2, 3, 4, 5];

        for (const numero of numeros) {
            console.log(numero);
        }

    



// while
    let while2 = 0
    while(while2 < 20){
        console.log(while2, 'while')
        while2++

        if(while2 > 10){
            console.log('break')
            break
        }
    }
    // DO WHILE
    let contador = 1;

    do {
        console.log(contador);
        contador++;
    } while (contador <= 5);













// for
    // ///    i = index
    // for (let i = 0; i <= 5; i++){
    //     //console.log(i)
    //     console.log(`linha ${i}`)
    // }
    // console.log('acabou')
    // for(let i = 5;i>=0;i--){
    //    console.log(`linha ${i}`)
    // }
    // console.log('acabou')
    // for (let p = 0; p<= 10; p++){
    //     const par = p % 2 == 0 ? 'par' : 'impar'
    //     console.log(p, par)
    // }
    // const frutas = ['maça', 'banana', 'uva', 'morango', 'goiaba', 'laranja', 'abacaxi', 'manga']
    // for(let i = 0;i<frutas.length;i++){
    //    //console.log(`'For fruit JavaScript' ${i}`)
    //    console.log(i) // 0, 1, 2, 3, 4, 5, 6, 7
    // }
    // ////////////////////////////////////////////////////////////////////////////////////////////
    // //for mais moderno

    // for (let r = 0;r <= 15;r++){
    //     if(r == 8){
    //        console.log('pulou o 8')
    //        continue //pulou o 8
    //     } 
    //     if(r == 10){
    //        console.log('acabou no 10 e nao no 15')
    //        break //parou no 10
    //     }

    //     console.log('r', r)
    // }


/// while

    // //while = teste logico
    // // while em JavaScript é uma estrutura de repetição essencial que
    // // permite a execução contínua de um bloco de código enquanto uma condição estabelecida for verdadeira.

    // let i = 0

    // while (i <= 10){
    //     console.log(i, 'while')
    //     i++
    // }

    // let r = 10
    // while(r > 100){
    //     console.log('nao vai dar')
    //     r++
    // }
    // console.log('nao vai dar, o while so executa True')


    // // DO (faça) - executa os comandos
    // //do/while tem quase o mesmo funcionamento que o while,
    // //a diferença é que com o uso dele teremos os comandos executados ao menos uma única vez.

    // let n = 10
    // do{
    //     console.log('executou o Do WhIle')
    //     n++
    // }while(n > 100){
    //     console.log('acabou o do while')
    //     n++
    // }

