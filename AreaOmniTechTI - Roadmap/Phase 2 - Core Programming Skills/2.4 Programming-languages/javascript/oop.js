// Classe base Pessoa
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  apresentar() {
    console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
}

// Subclasse Estudante
class Estudante extends Pessoa {
  constructor(nome, idade, curso) {
    super(nome, idade);
    this.curso = curso;
  }

  apresentar() {  // polimorfismo via sobrescrita
    console.log(`Olá, sou ${this.nome}, tenho ${this.idade} anos e estudo ${this.curso}.`);
  }
}

// Teste
const pessoas = [
  new Pessoa("Ana", 30),
  new Estudante("Bruno", 22, "Engenharia")
];

pessoas.forEach(p => p.apresentar());
