# ==========================
# OBJETOS EM PYTHON
# ==========================

# 1. Definindo uma classe (molde para criar objetos)
class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome      # atributo de instância
        self.idade = idade

    def apresentar(self):
        print(f"Olá, meu nome é {self.nome} e tenho {self.idade} anos.")

# 2. Criando objetos (instâncias da classe)
p1 = Pessoa("Maria", 30)
p2 = Pessoa("João", 25)

# 3. Usando métodos e atributos
p1.apresentar()  # Olá, meu nome é Maria e tenho 30 anos.
print(p2.nome)   # João
print(p2.idade)  # 25

# 4. Modificando atributos
p2.idade = 26
p2.apresentar()  # Olá, meu nome é João e tenho 26 anos.

# 5. Adicionando atributos dinamicamente
p1.profissao = "Engenheira"
print(p1.profissao)  # Engenheira

# 6. Verificando o tipo do objeto
print(type(p1))  # <class '__main__.Pessoa'>

# 7. Dica: tudo em Python é objeto!
print(isinstance(p1, object))  # True
print(isinstance(10, object))  # True
print(isinstance([1, 2, 3], object))  # True

# 8. Métodos especiais (exemplo: __str__)
class Produto:
    def __init__(self, nome, preco):
        self.nome = nome
        self.preco = preco

    def __str__(self):
        return f"{self.nome} - R${self.preco:.2f}"

produto = Produto("Notebook", 3500)
print(produto)  # Notebook - R$3500.00

# DICA: Objetos permitem organizar e reutilizar código, modelando entidades do mundo real.