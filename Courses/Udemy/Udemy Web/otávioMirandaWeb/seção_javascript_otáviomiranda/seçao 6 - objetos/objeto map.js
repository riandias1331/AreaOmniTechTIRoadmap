const pessoas = [
    {id:  1, nome: 'Rian',},
    {id:  2, nome: 'ian',},
    {id:  3, nome: 'rei',},
    {id:  4, nome: 'ilza',}
];

// const novaPessoas = {}
// for (const {id, nome} of pessoas){
//     const {id} = pessoas
//     novaPessoas[id] = {...pessoas}
// }

const novaPessoas = new Map()
for (const pessoa of pessoas){
    const {id} = pessoas
    novaPessoas.set(id, {...pessoas})
}

console.log(novaPessoas)