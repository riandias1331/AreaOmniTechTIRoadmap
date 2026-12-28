//A herança de classes em JavaScript permite criar uma hierarquia de classes, 
// onde as classes filhas herdam as propriedades e métodos da classe pai.


// Produtyo -> aumento, desconto
//camisa, caneca, lapis
function Produto(nome, preço){
     this.nome = nome
     this.preço = preço   
}
Produto.prototype.aumento = function (quantia){
    this.preço += quantia
}
Produto.prototype.desconto = function (quantia){
    this.preço -= quantia
}

function Camisa(nome,preço,cor){
    Produto.call(this, nome, preço)
}

Camisa.prototype = Object.create(Produto.prototype)// prototype diferente do camisa para nao dar erro
Camisa.prototype.constructor =  Camisa

const camisa = new Camisa('regata', 75, 'red')
camisa.aumento(10)

console.log(camisa)