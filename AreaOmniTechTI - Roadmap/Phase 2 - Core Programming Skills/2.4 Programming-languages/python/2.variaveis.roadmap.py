# Declaração de variáveis
name = 'Rian'
age = 19
global_var = 'global'

# entrada e saída
idade = input("Digite sua idade: ") # Entrada
print("Você tem", idade, "anos.")   # Saída

# Declaração de variáveis com diferentes palavras-chave
global_var = 'Eu sou global'
block_var = 'Eu sou local ao bloco'
constant_value = 42

# Exibindo as variáveis
print(global_var)  # Saída: Eu sou global
print(block_var)   # Saída: Eu sou local ao bloco
print(constant_value)  # Saída: 42

# Tipos de dados:

# Number: Representa números, tanto inteiros quanto flutuantes.
age2 = 25

# String: Representa sequências de caracteres.
name2 = "Rian"
print(name2, 'tem', len(name2), 'letras')

# Boolean: Representa valores lógicos True ou False.
is_student = True
print(not is_student, not True, not False)

# None: Representa uma variável que foi declarada, mas não inicializada.
undefined_var = None

# None: Representa um valor intencionalmente vazio ou ausente.
empty_value = None

# Symbol: Não há um equivalente direto em Python. Pode-se usar strings ou outros tipos conforme necessário.

# BigInt: Python não precisa de um tipo especial para números grandes. Ele suporta arbitrariamente grandes inteiros com o tipo `int`.
big_number = 1234567890123456789012345678901234567890

# Escopo
# Global: Variáveis declaradas fora de qualquer função ou bloco.
# Local: Variáveis declaradas dentro de uma função.

# Hoisting
# Em Python, não há hoisting como em JavaScript. Variáveis precisam ser declaradas antes de seu uso.
