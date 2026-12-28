function endereço (rua, cidade, cep){
    this.rua = rua
    this.cidade = cidade
    this.cep = cep
}

const endereço1 = new endereço('a', 'b', 'c')
const endereço2 = new endereço('a', 'b', 'c')

function saoIguais(){
    //comparar se as propriedades sao iguais

}

function temEndereçoIguais(endereço1, endereço2){
    //comparando se a referencia aponta para o mesmo local na memoria
}