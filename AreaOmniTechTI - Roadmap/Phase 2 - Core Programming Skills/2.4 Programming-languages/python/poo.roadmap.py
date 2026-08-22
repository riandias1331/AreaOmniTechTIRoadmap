# ==========================
# PROGRAMAÇÃO ORIENTADA A OBJETOS (POO) EM PYTHON
# ==========================

# 1. DEFININDO UMA CLASSE
class Pessoa:
    # Método construtor (__init__) inicializa os atributos do objeto
    def __init__(self, nome, idade):
        self.nome = nome      # atributo de instância
        self.idade = idade

    # Método de instância
    def apresentar(self):
        print(f"Olá, meu nome é {self.nome} e tenho {self.idade} anos.")

# 2. CRIANDO OBJETOS (INSTÂNCIAS)
p1 = Pessoa("Maria", 30)
p2 = Pessoa("João", 25)

p1.apresentar()  # Olá, meu nome é Maria e tenho 30 anos.
p2.apresentar()  # Olá, meu nome é João e tenho 25 anos.

# 3. HERANÇA
class Estudante(Pessoa):  # Estudante herda de Pessoa
    def __init__(self, nome, idade, curso):
        super().__init__(nome, idade)  # Chama o construtor da classe mãe
        self.curso = curso

    # Sobrescrevendo método
    def apresentar(self):
        print(f"Sou {self.nome}, tenho {self.idade} anos e estudo {self.curso}.")

aluno = Estudante("Ana", 20, "Engenharia")
aluno.apresentar()  # Sou Ana, tenho 20 anos e estudo Engenharia.

# 4. ENCAPSULAMENTO
class ContaBancaria:
    def __init__(self, titular, saldo):
        self.titular = titular
        self.__saldo = saldo  # atributo privado (por convenção, não acessível diretamente)

    def depositar(self, valor):
        self.__saldo += valor

    def sacar(self, valor):
        if valor <= self.__saldo:
            self.__saldo -= valor
            return True
        else:
            print("Saldo insuficiente!")
            return False

    def ver_saldo(self):
        return self.__saldo

conta = ContaBancaria("Carlos", 1000)
conta.depositar(500)
conta.sacar(200)
print("Saldo atual:", conta.ver_saldo())  # Saldo atual: 1300

# 5. POLIMORFISMO
# Objetos de diferentes classes podem ter métodos com o mesmo nome, mas comportamentos diferentes.
pessoas = [Pessoa("Lucas", 40), Estudante("Bia", 22, "Medicina")]
for pessoa in pessoas:
    pessoa.apresentar()  # Chama o método apropriado para cada objeto

# DICA: POO é útil para organizar códigos grandes, modelar entidades do mundo real e facilitar manutenção.
# 6. PROPRIEDADES (GETTERS E SETTERS)
class Produto:
    def __init__(self, nome, preco):
        self.nome = nome
        self.__preco = preco  # Atributo privado

    @property
    def preco(self):
        return self.__preco

    @preco.setter
    def preco(self, novo_preco):
        if novo_preco < 0:
            raise ValueError("O preço não pode ser negativo.")
        self.__preco = novo_preco
produto = Produto("Notebook", 2500)
print(produto.preco)  # Acessa o preço usando o getter  







# 

class Pessoa:
    def __init__(self, nome: str, idade: int):
        self.nome = nome
        self.idade = idade

    def apresentar(self):
        print(f"Olá, meu nome é {self.nome} e tenho {self.idade} anos.")


class Estudante(Pessoa):
    def __init__(self, nome: str, idade: int, curso: str):
        super().__init__(nome, idade)
        self.curso = curso

    def apresentar(self):
        print(f"Olá, sou {self.nome}, tenho {self.idade} anos e estudo {self.curso}.")


if __name__ == "__main__":
    pessoas = [
        Pessoa("Ana", 30),
        Estudante("Bruno", 22, "Engenharia")
    ]

    for pessoa in pessoas:
        pessoa.apresentar()  # dinamicamente escolhe o método correto
