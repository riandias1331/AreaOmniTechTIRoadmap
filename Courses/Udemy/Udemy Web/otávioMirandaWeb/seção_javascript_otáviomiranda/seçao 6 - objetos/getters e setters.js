// Getters = obter valor / /  Setters = setar valor

//defineProperty e defineProperties
function Produto(produto, preço, estoque) {
    this.produto = produto
    this.preço = preço
    
    Object.defineProperty(this, 'estoque', {
        enumerable: true, // mostra a chave
        //value: estoque,
        //writable: false, // controla se o valor pode ou nao ser alterado true or false
        configurable: true, // pode apagar, editar, reconfigurar? true or false

        get: function (){ // Produto { produto: 'Camisa', 'preço': 120, estoque: [Getter] }
            return estoque
        },

        set: function (valor){
            console.log(valor)
        }
    })
}
const p1 = new Produto('Camisa', 120, 3)
//p1.estoque = 5000
//delete p1.estoque
p1.estoque = ' valor de 100'
console.log(p1)