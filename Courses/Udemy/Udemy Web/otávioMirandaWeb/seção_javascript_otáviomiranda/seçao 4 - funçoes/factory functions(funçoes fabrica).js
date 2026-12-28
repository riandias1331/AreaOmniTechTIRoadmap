/** Factory Function -> objects
 * cameo case minuscula = criaPessoa
 é uma técnica que permite criar objetos de forma eficiente e flexível, 
 tornando o código mais organizado e fácil de manter.
 */

function criaPessoa(nome, sobrenome, altura, peso){
   return{
    nome, 
    sobrenome,

    //getter
    get nomeCompleto(){
        return `${this.nome} ${this.sobrenome}`
    },

    //setter
    set nomeCompleto(valorSetterName){ 
        valorSetterName = valorSetterName.split(' ') //retorna/ transforma um array
        this.nome = valorSetterName.shift() // remove
        console.log(valorSetterName)
    },

    fala(assuunto){
        return `${nome} esta falando ${assuunto}.`
    },
    altura: altura,
    peso: peso,
    //getter
    get imc(){// fingiu ser um atributo
        const indice = this.peso / (this.altura ** 2)
        return indice.toFixed(2) // 2 casas decimais
    }
   }
}

const p1 = criaPessoa('Rian', 'Dias', 1.80, 80)
p1.nomeCompleto = 'Rian Pereira Dias'
console.log(p1.nome)
console.log(p1.nomeCompleto) //com get posso executar sem o ()
//console.log(p1.imc())
console.log(p1.imc) // com get posso usar sem os parenteses
console.log(p1.fala('Falando sobre JavaScript'))




console.log('##############')


const criaCelular = (marca, tela, bateria) => {
    return{
        marca,
        tela,
        bateria,
    
    //    StartSystem : function (){
        StartSystem(){
            console.log('Iniciando Sistema')
        }

    }
}

const celular1 = criaCelular(Apple, '6 polegadas', 5000)
console.log(celular1)