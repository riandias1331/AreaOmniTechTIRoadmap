class ControleRemoto {
    constructor(tv) {
        this.tv = tv
        this.volume = 0
    }
    // metodo de  instancia
    aumentarVolume(){
        this.volume += 2
    }
    diminuirVolume(){
        this.volume = -2
    }

    //metodo estatico
    static trocarpilha(){
        console.log('ok, vou trocar  pilha')
    }
}

const controle1 = new ControleRemoto('Samsumg')
controle1.aumentarVolume()
// controle1.aumentarVolume()
// controle1.aumentarVolume()
// controle1.aumentarVolume()
console.log(controle1)

ControleRemoto.trocarpilha()