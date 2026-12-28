class DispositivosEletronicos{
    constructor(nome){
        this.nome = nome
        this.ligado = false
    }
    ligar(){
        if(this.ligado) {
            console.log(this.nome + 'dispositivo ligado')
            return
        }
        this.ligado = true
    }
    desligar(){
        if(!this.ligado){
            console.log(this.nome + ' ja ligado')
            return
        }
        this.ligado = false
    }
}

// const d1 = new DispositivosEletronicos('galaxy s23')
// d1.ligar()
// console.log(d1)

class Smartphone extends DispositivosEletronicos{
    constructor(nome, cor){
        super(nome)
        this.cor = cor
    }
}

const s1 = new Smartphone('iphone 15', 'branco')
console.log(s1)