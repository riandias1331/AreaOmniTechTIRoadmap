'''
====================================
           INTRODUÇÃO AO PYTHON
====================================
Python é uma linguagem de programação de alto nível, interpretada, 
dinâmica e fácil de aprender, muito usada em web, data science, IA e automações.
'''

'''
====================================
       VARIÁVEIS E TIPOS DE DADOS
====================================
'''
# Variáveis
variable = 'Python'

# Tipos de dados primitivos
number_int = 1331          # inteiro
number_float = 1331.2013   # decimal
text = 'String'            # string
boolean_value = True       # booleano

# Estruturas de dados
list_value = [1, 2, 3]          # lista
tuple_value = (1, 2, 3)         # tupla
dictionary_value = {'nome': 'Rian', 'idade': 20} # dicionário
set_value = {1, 2, 3}           # conjunto

'''
====================================
          CONDICIONAIS
====================================
'''
number = int(input('Digite um número: '))

if number % 2 == 0:
    print('Par')
elif number % 2 != 0:
    print('Ímpar')
else:
    print('Indefinido')

'''
====================================
           LAÇOS DE REPETIÇÃO
====================================
'''
# for
name = 'Rian'
for letter in name:
    print(letter)

# while
condition = True
counter = 0
while counter < 5:
    counter += 1
    print(counter)

# loop do-while não existe, mas podemos simular
counter2 = 0
while True:
    print('Executando loop')
    counter2 += 1
    if counter2 >= 3:
        break

'''
====================================
          FUNÇÕES
====================================
'''
def calculator(n1, n2):
    return n1 + n2

print(calculator(10, 30))

# Lambda
soma = lambda a, b: a + b
print(soma(5, 7))

# List comprehension
numbers = [1,2,3,4,5,6]
squared = [x**2 for x in numbers if x % 2 == 0]
print(squared)

'''
====================================
           MANIPULAÇÃO DE LISTAS
====================================
'''
list2 = [1,2,3,4,5]
list2.append(6)     # adiciona no final
list2.pop()         # remove último
list2.insert(0, 0)  # adiciona na posição 0
print(list2)

'''
====================================
          DICIONÁRIOS
====================================
'''
dictionary = {'nome': 'Rian', 'idade': 20}
print(dictionary['nome'])
dictionary['idade'] = 21  # atualizar
dictionary.pop('idade')   # remover chave

'''
====================================
          set
====================================
'''
set_value = {1, 2, 3}
set_value.add(4)        # adiciona  
set_value.remove(2)     # remove
print(set_value)


'''
====================================
          Tuples
====================================
'''
tuple2 = (1, 2, 3, 4, 5)
print(tuple2[0])        # acesso
print(len(tuple2))      # tamanho
# tuple2[0] = 10        # erro, imutável
print(tuple2)
# desempacotamento
a, b, c, d, e = tuple2
print(a, b, c, d, e)

'''
====================================
          List
====================================
'''
list3 = [1, 2, 3, 4, 5]
print(list3[0])         # acesso
print(len(list3))       # tamanho
list3[0] = 10           # mutável
print(list3)
# desempacotamento
a, b, c, d, e = list3
print(a, b, c, d, e)


'''
====================================
         Métodos todas as estruturas dados
====================================
'''
print(len(list2))               # tamanho da lista
print(len(dictionary))          # tamanho do dicionário
print(list2.index(3))          # índice do valor
print(3 in list2)              # verifica se 3 está na lista
print(dictionary.keys())        # chaves do dicionário
print(dictionary.values())      # valores do dicionário
print(dictionary.items())       # itens do dicionário
print(set_value.add(4))        # adiciona ao conjunto
print(set_value.remove(2))     # remove do conjunto
print(2 in set_value)          # verifica se 2 está no conjunto

# metodos list
list2.sort()                    # ordena a lista
list2.reverse()                 # inverte a lista
list2.clear()                   # limpa a lista
list2.extend([7,8,9])           # estende a lista com outra lista
list2.count(3)                  # conta ocorrências de 3 na lista
list2.copy()                   # cria uma cópia da lista
list2.remove(4)                 # remove o primeiro 4 encontrado na lista
list2.insert(2, 10)             # insere 10 na posição 2
list2.pop(1)                    # remove o item na posição 1
list2.index(5)                  # retorna o índice do primeiro 5 encontrado
list2.sort(reverse=True)        # ordena a lista em ordem decrescente
list2.reverse()                 # inverte a ordem da lista
list2.clear()                   # remove todos os itens da lista
list2.extend([10, 11, 12])      # adiciona múltiplos itens ao final da lista
list2.count(3)                  # conta quantas vezes o valor 3 aparece na lista

# metodos dict
dictionary.get('nome')          # obtém o valor da chave 'nome'
dictionary.update({'idade': 22}) # atualiza ou adiciona a chave 'idade'
dictionary.clear()              # limpa o dicionário
dictionary.copy()               # cria uma cópia do dicionário
dictionary.pop('idade')         # remove a chave 'idade' e retorna seu valor
dictionary.keys()               # retorna as chaves do dicionário
dictionary.values()             # retorna os valores do dicionário  
dictionary.items()              # retorna os itens (chave, valor) do dicionário
dictionary.setdefault('cidade', 'São Paulo') # adiciona a chave 'cidade' se não existir
dictionary.popitem()            # remove e retorna um par (chave, valor) arbitrário
dictionary.update({'pais': 'Brasil'}) # adiciona ou atualiza a chave 'pais'
dictionary.clear()              # remove todos os itens do dicionário
dictionary.copy()               # cria uma cópia do dicionário


# metodos set
set_value.add(5)                # adiciona o elemento 5 ao conjunto
set_value.remove(1)             # remove o elemento 1 do conjunto
set_value.discard(10)           # remove o elemento 10 se existir, sem erro
set_value.pop()                 # remove e retorna um elemento arbitrário do conjunto
set_value.clear()               # remove todos os elementos do conjunto
set_value.union({6,7})         # retorna a união com outro conjunto
set_value.intersection({2,3})  # retorna a interseção com outro conjunto
set_value.difference({2})      # retorna a diferença com outro conjunto
set_value.symmetric_difference({3,4,5}) # retorna a diferença simétrica com outro
set_value.issubset({1,2,3,4,5}) # verifica se é subconjunto de outro conjunto
set_value.issuperset({1,2})    # verifica se é superconjunto de outro conjunto
set_value.isdisjoint({6,7})    # verifica se não tem elementos em comum



'''
====================================
           IMPORTS E MÓDULOS
====================================
'''
import math
import os
from datetime import datetime

print(math.sqrt(16))
print(os.getcwd())
print(datetime.now())

'''
====================================
          TRATAMENTO DE EXCEÇÕES
====================================
'''
try:
    resultado = 10 / 0
except ZeroDivisionError:
    print('Divisão por zero não é permitida!')
finally:
    print('Sempre executa')

'''
====================================
            DICAS FINAIS
====================================
- Use nomes descritivos para variáveis e funções
- Use comentários para documentar
- Experimente REPL ou Jupyter Notebook
- Organize código em módulos e pacotes
'''
# Fim do script 