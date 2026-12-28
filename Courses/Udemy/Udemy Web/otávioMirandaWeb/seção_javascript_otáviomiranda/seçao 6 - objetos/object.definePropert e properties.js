//defineProperty = Esse método permite uma precisa inclusão ou modificação de uma propriedade em um objeto.
function Produto(produto, preço, estoque) {
    this.produto = produto
    this.preço = preço
    this.estoque = estoque
    Object.defineProperty(this, 'estoque', {
        enumerable: true, // mostra a chave
        value: estoque,
        writable: false, // controla se o valor pode ou nao ser alterado true or false
        configurable: true // pode apagar, editar, reconfigurar? true or false
    })
}
const p1 = new Produto('Camisa', 120, 3)
p1.estoque = 5000
//delete p1.estoque
console.log(p1)



//defineProperties = define todas as propriedades correspondentes para as propriedades próprias enumeráveis de props sobre o objeto obj.
function Produto2(produto22, preço22, estoque) {
    Object.defineProperty(this, 'estoque', {
        enumerable: true, // mostra a chave
        value: estoque,
        writable: false, // controla se o valor pode ou nao ser alterado true or false
        configurable: true // pode apagar, editar, reconfigurar? true or false
    })

    Object.defineProperties(this, {
        produto22: {
            enumerable: true, // mostra a chave
            value: produto22,
            writable: false, // controla se o valor pode ou nao ser alterado true or false
            configurable: true // pode apagar, editar, reconfigurar? true or
        },
        preço22: {
            enumerable: true, // mostra a chave
            value: preço22,
            writable: false, // controla se o valor pode ou nao ser alterado true or false
            configurable: true // pode apagar, editar, reconfigurar? true or
        }
    })
}
const p2 = new Produto2('Camisa', 120, 3)
p1.estoque = 5000
//delete p1.estoque
console.log(p2)