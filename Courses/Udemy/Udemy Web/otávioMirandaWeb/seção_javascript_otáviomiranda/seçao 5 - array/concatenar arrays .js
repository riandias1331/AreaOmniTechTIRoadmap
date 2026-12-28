const a1 = [1,2,3]
const a2 = [4,5,6]
const a3 = a1.concat(a2)

console.log(a3)



const a4 = a1.concat(a2, ['concatenou', 80, 'GaloDoido'])
console.log(a4) //[ 1, 2, 3, 4, 5, 6, 'concatenou', 80, 'GaloDoido' ]



const a5 = [...a1, 'meio', ...a2]
console.log(a5)