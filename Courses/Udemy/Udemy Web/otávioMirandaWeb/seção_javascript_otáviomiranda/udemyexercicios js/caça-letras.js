const stringCounter = (letter, string) =>{
    let cont = 0
    // console.log(element)
    for(let i in string){
        console.log(string[i])
        if(letter == string[i]){
            cont++
        }
    }
    console.log('essa letra aparece no total de ' + cont + (cont === 1 ? '  vez' : ' vezes'))
}

stringCounter('o', 'rian') // = 0
stringCounter('a', 'rian') // = 1
stringCounter('l', 'paralelepipedo') // = 2
stringCounter('a', 'aojhsmdmkhaka~,çdkjda.a~,ç') // = 5



/////////////////////



