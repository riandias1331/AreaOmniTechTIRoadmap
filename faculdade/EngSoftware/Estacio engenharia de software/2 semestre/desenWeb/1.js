function somar(params) {
    var total = 0
    for(var x = 0; x < params; x++){
        total += x
    }
    return total
}

console.log(somar(15))

//////////////

let frutas = new Array('banana', 'laranja', 'limao')

frutas.shift()
frutas.splice(1, 1, 'uva')

for (let i = 0; i < frutas.length; i++){
    console.log(frutas[i] + '|')
}