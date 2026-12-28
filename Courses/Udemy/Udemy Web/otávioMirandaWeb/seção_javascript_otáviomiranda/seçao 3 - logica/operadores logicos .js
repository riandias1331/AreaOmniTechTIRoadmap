/**
 && => and (e) 
 || => or (ou)
 ! => not (nao)
 */

input1 = 'fire1'
bullets = 30

if (input1 && bullets >=1){
    console.log('atirar True')
}


const expressor = false || true
console.log(expressor) //true  (so e false quando se todas elas for falses (eng software))


const bool1 = true
console.log(!bool1) //false

// /**
//  && => and (e) 
//  || => or (ou)
//  ! => not (nao)
//  */

//  //AND = (so é true quando se todos forem true (eng software))
//  input1 = 'fire1'
//  bullets = 30
//  if (input1 && bullets >=1){
//      console.log('atirar True')
//  }
//  console.log(false && false) // false
//  console.log(false && true) // false
//  console.log(true && false) // false
//  console.log(true && true) // true
 
//  // OR = (so é false quando se todos forem falses (eng software))
//  const expressorOr = false || true
//  console.log(expressor) //true  
//  console.log(false || false) // false
//  console.log(false || true) // true
//  console.log(true || false) // true
//  console.log(true || true) // true

//  // NOT = (so é false quando se todos forem falses (eng software))
//  const bool1 = true
//  console.log(!bool1) //false
//  console.log(bool1) //true

// // outras portas:
// //nor
// //nand
// //xor
// //xnor