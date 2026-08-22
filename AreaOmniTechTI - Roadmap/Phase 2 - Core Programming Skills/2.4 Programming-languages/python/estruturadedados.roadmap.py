# DICA: Quando usar cada estrutura?
# - Lista: quando precisa de ordem e pode alterar os dados
# - Tupla: quando precisa de ordem, mas os dados não mudam
# - Dicionário: quando precisa de associação chave-valor
# - Set: quando precisa de elementos únicos e não se importa com a ordem
# - Numpy array: para operações matemáticas eficientes com vetores/matrizes



# Vetores são arrays unidimensionais.   Matrizes são arrays bidimensionais.
# Vetor
vetor = [1, 2, 3, 4]

# Matriz com numpy
import numpy as np
matriz = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])


# lists
arr = [1, 2, 3, 4]
arr.append(5)  # Adiciona um elemento no final
element = arr[0]  # Acessa o primeiro elemento


#dictionary
# dic = 

#sets

#tuplas
tuplas = ()



# ==========================
# ESTRUTURAS DE DADOS EM PYTHON
# ==========================

# 1. LISTAS (arrays unidimensionais ou vetores)
# Listas são coleções ordenadas e mutáveis de elementos.
vetor = [1, 2, 3, 4]
vetor.append(5)        # Adiciona o elemento 5 ao final
primeiro = vetor[0]    # Acessa o primeiro elemento
vetor[1] = 10          # Modifica o segundo elemento
del vetor[2]           # Remove o terceiro elemento
print("Lista (vetor):", vetor)

vetor2 = ["maçã", "banana", "cereja"]
vetor2.append("laranja") # Adiciona "laranja"
vetor2.remove("cereja") # Remove "cereja"
print("Lista de frutas:", vetor2)



# 2. MATRIZES (arrays bidimensionais) com numpy
# Matrizes são listas de listas, mas para operações matemáticas, usamos numpy.
import numpy as np
matriz = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])
print("Matriz com numpy:\n", matriz)
print("Elemento linha 1, coluna 2:", matriz[0, 1])  # Acessa elemento na linha 1, coluna 2

# 3. DICIONÁRIOS (dict)
# Dicionários armazenam pares chave-valor.
dic = {
    "nome": "Maria",
    "idade": 25,
    "cidade": "São Paulo"
}
dic["profissao"] = "Engenheira"  # Adiciona nova chave
idade = dic["idade"]             # Acessa valor pela chave
print("Dicionário:", dic)

# 4. CONJUNTOS (sets)
# Sets são coleções não ordenadas de elementos únicos.
conjunto = {1, 2, 3, 3, 4}
conjunto.add(5)          # Adiciona elemento
conjunto.remove(2)       # Remove elemento
print("Conjunto (set):", conjunto)
print("Existe o 3 no conjunto?", 3 in conjunto)

# 5. TUPLAS (tuples)
# Tuplas são coleções ordenadas e imutáveis.
tupla = (10, 20, 30)
primeiro_tupla = tupla[0]  # Acessa elemento
# tupla[1] = 40  # Isso daria erro, pois tuplas não podem ser alteradas
print("Tupla:", tupla)


# Exemplos extras:
# List comprehension (criar listas rapidamente)
quadrados = [x**2 for x in range(5)]
print("Quadrados:", quadrados)

# Iterando sobre dicionários
for chave, valor in dic.items():
    print(f"{chave}: {valor}")

# Operações com sets
outro_conjunto = {3, 4, 5, 6}
print("União:", conjunto | outro_conjunto)
print("Interseção:", conjunto & outro_conjunto)


# 6. Sets são coleções não ordenadas de elementos únicos.
conjunto = {1, 2, 3, 3, 4}
conjunto.add(5)          # Adiciona elemento
conjunto.remove(2)       # Remove elemento
print("Conjunto (set):", conjunto)
print("Existe o 3 no conjunto?", 3 in conjunto)