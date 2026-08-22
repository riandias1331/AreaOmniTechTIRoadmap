const bubleshort = (array) => {
    let n = array.length
    let trocado

    do{
        trocado = false
        for(let i = 0; i < n; i++ ){
            if(array[i] > array[i - 1]){
                let temp = array[i]
                array[i] = array[i + 1]
                array[i + 1] = temp
                trocado = true
            }
        }

        n--
    }
    while(trocado)

    return array
}

console.log(bubleshort([5, 3, 8, 2]))


const array77 = [98282, 987, 876, 1, 898]
array77.sort()
console.log(array77)