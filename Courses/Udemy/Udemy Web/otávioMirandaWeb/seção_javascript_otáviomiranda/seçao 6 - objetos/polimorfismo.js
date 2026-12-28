// polimorfismo ->  permite que diferentes objetos respondam a mesma mensagem cada um a sua maneira.

//SuperClasses
function Conta(agencia, conta, saldo) {
    this.agencia = agencia
    this.conta = conta
    this.saldo = saldo
    
}
Conta.prototype.sacar = function (valor){
    if(this.saldo < valor) {
        this.versaldo()
        return
    }
    this.saldo -= valor
}
Conta.prototype.depositar = function (valor){
    this.saldo += valor
    this.versaldo()
}
Conta.prototype.versaldo = function (valor){
    console.log(`Ag\c: ${this.agencia}/ ${this.conta}`)
}