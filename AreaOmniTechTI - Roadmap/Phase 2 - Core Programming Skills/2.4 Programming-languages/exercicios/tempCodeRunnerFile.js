function torrenumeros(n){
    for(let i = 0; i <= n; i++){
        const espacos = ' '.repeat(n - i)
        const numeros = i.toString().repeat(2 * i - 1)
        console.log(espacos + numeros)
    }
}
torrenumeros(5)
