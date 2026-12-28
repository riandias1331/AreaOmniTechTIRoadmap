function recursiva (max){
    if(max >= 10) return
    max ++
    console.log(max)
    recursiva(max)
     
    // executa o laço ate o 10 // -10 ate 10
}
recursiva(-10)