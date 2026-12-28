
const _velocidade_ = Symbol('velocid')
class Carro{
    constructor(nome){
        this.nome = nome
        this[_velocidade_]= 0
    }
    set velocidade(valor){
        if(typeof valor !== 'number') return
        if(valor >= 100 || valor <= 0) return
        this[_velocidade_] --
    }
    get velocidade(){
        return this[_velocidade_]
    }
    acelerar(){
        if(this[_velocidade_] >= 100){
            this[_velocidade_]--
        }
        
    }
    freiar(){
        if(this[_velocidade_] <= 0) return
            this[_velocidade_]--
        
    }
}

const c1 = new Carro('Ix35')

// for(let i = 0; i <= 200;i++){
//     c1.acelerar()
// }

c1.velocidade = 99
console.log(c1.velocidade)