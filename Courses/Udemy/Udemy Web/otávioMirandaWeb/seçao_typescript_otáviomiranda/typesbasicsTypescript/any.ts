// any2 TypeScript: 
//  permite qualquer tipo de dado, mas é recomendado evitar seu uso. Ultilize apenas em ultimos casos.

let x1: any
x1 = 100
x1 = 'luiz'
x1 = 900
x1 = 'x1'

const y2 = 800

console.log(x1 + y2); // any2 TypeScript: permite qualquer tipo de dado, mas é recomendado evitar seu uso. Ultilize apenas em ultimos casos.
//



function showmessage(msg: string) {
    return msg;
}

function showmessage2(msg: any) {
    return msg;
}