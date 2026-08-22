/**
 && => and (e) 
 || => or (ou)
 ! => not (nao)
 */

 //AND = (so é true quando se todos forem true (eng software))
 input1 = 'fire1'
 bullets = 30
 if (input1 && bullets >=1){
     console.log('atirar True')
 }
 console.log(false && false) // false
 console.log(false && true) // false
 console.log(true && false) // false
 console.log(true && true) // true

        console.log(true && true); // Saída: true
        console.log(false && (10 > 5)); // Saída: false

 
 // OR = (so é false quando se todos forem falses (eng software))
 const expressorOr = false || true
 console.log(expressor) //true  
 console.log(false || false) // false
 console.log(false || true) // true
 console.log(true || false) // true
 console.log(true || true) // true


        console.log(true || (5 < 3)); // Saída: true
        console.log(false || (5 < 3)); // Saída: false


 // NOT = (so é false quando se todos forem falses (eng software))
 const bool1 = true
 console.log(!bool1) //false
 console.log(bool1) //true

        console.log(!false); // Saída: true
        console.log(!(10 < 5)); // Saída: true


// outras portas:
//nor
//nand
//xor
//xnor

//exerciicos:

    // Combinação de operadores lógicos
        let idade = 25;
        let temCarteira = true;
        let podeDirigir = (idade >= 18) && temCarteira;

        console.log(podeDirigir); // Saída: true