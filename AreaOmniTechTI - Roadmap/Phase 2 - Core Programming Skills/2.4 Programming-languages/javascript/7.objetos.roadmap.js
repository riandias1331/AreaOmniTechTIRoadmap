const pessoa = {
    nome: 'Rian',
    Sobrenome: 'Dias',
 
 }
 
 console.log(pessoa, 'aaa')
 
 const pessoa1 = new Object()
 pessoa1.nome = 'Luiz'
 pessoa1.Sobrenome = 'Silva'
 pessoa1.apagar = 'apagar'
 pessoa1.apagou = 'apagou o apagar'
 pessoa1.idade = 19
 delete pessoa1.apagar // deletar atributo
 
 pessoa1.falarNome = function(){
    return(`${this.nome} esta falando seu nome.`)
 }
 pessoa1.getDatanascimento  = function(){
    const dataAtual = new Date()
      return dataAtual.getFullYear() - this.idade
 }
 console.log(pessoa1)
 pessoa1.falarNome()
 pessoa1.getDatanascimento()
 console.log(pessoa1.getDatanascimento())
 
 
 for (let chave in pessoa1){
    console.log(chave)
 }
 
 
 function Camisa(nome,preço,){
    Produto.call(this, nome, preço)
 }
 
 
 const camisa = new Camisa('regata', 75, 'red')
 camisa.aumento(10)
 
 console.log(camisa)