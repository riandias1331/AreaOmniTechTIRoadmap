/**
 *  return o array invertido
 */

array1 = [1, 4, 6, 3]
// return 3, 6, 4, 1

const revertArray = (a) => {
    
    let ponteiroMenor  = 0
    let ponteiroMaior = a.lengh

    while (ponteiroMenor < ponteiroMaior){

        let tmp = a[ponteiroMenor]
        a[ponteiroMenor] = a[ponteiroMaior]
        a[ponteiroMaior] = tmp

        ponteiroMenor++
        ponteiroMaior--
    }

} 


console.log(revertArray())