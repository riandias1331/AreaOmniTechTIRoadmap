const name = 'rian'
const lastName = 'dias'
let age = 19

const pessoa = () => {
    return 'Pessoa: ', name, lastName, age
}
pessoa()

const pessoa2 = () => name + ' ' + lastName + ' ' + age

module.exports.pessoa = pessoa
// module.exports.name = name
// module.exports.lastNamename = lastName
// module.exports.age = age
// mais curto
exports.name = name
exports.lastName = lastName
exports.age = age
exports.pessoa = pessoa
this.qualquercoisa = 'o que eu quiser exportar'


console.log(module.exports, 'module exports')
// {
    //     pessoa: [Function: pessoa],
    //     name: 'rian',
    //     lastNamename: 'dias',
    //     age: 19
    // }
    
    
console.log(module)
// {
//     id: '.',
    //     path: 'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\Udemy JavaScript\\UdemyNodeJS\\seçao10-nodejs\\modules',
    // exports: {
//     pessoa: [Function: pessoa],
//     name: 'rian',
//     lastNamename: 'dias',
//     age: 19
//   },
//     filename: 'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\Udemy JavaScript\\UdemyNodeJS\\seçao10-nodejs\\modules\\modulos.secao10node.js',
//     loaded: false,
//     children: [],
//     paths: [
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\Udemy JavaScript\\UdemyNodeJS\\seçao10-nodejs\\modules\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\Udemy JavaScript\\UdemyNodeJS\\seçao10-nodejs\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\Udemy JavaScript\\UdemyNodeJS\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\Udemy JavaScript\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\Udemy\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\curse\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\Programming\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\softEngiiner\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\Study()\\node_modules',
    //       'e:\\user\\Documents\\RIANMG\\node_modules',
    //       'e:\\user\\Documents\\node_modules',
    //       'e:\\user\\node_modules',
    //       'e:\\node_modules'
    //     ]
    //   }



exports.pessoa2 = pessoa2


class Car1 {
    constructor(nameCar){
        this.CarName = nameCar
    }
}

exports.Car = Car1