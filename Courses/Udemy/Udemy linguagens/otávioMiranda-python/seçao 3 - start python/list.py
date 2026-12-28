'''
tipo List -> lista mutavel
metodos uteis = append, insert, pop, clear, extend, +..
insert -> adciona um item no indice escolhido


list == array

'''

#converçao
nomes = 'rian', 'Ian'
nomesList = list(nomes)
print(nomesList)


#        +01234
#        -54321
string = 'ABCDE' # 5 caracteres  len()

#lista = list() -> funçao lista

#        0      1    2    3       4 
list2 = [True, 123, [], 'Rian', 1.2]
list2[4] = 1.3
print(list2)
print(list2[1], type(list2[1])) # 123 <class 'int'>
print('barreira ########')


lista = [True, 'Rian', [],  1.20, 13, 'apaga']
lista[3] = 180

lista.append('append = Adciona no final')# append -> adciona um item no final
lista.pop() # remove do final da lista
#            indice,   valor para adcionar 
lista.insert(   0     ,       5) ## adciona no indice 
del lista[5]
print(lista)


######################################################################
#        0 1 2 3 4 5
list1 = [1,2,3,4,5,6]
print(type(list1)) #<class 'list'>

## concatenar lista  + extend

lista_A = [1,2,3]
lista_B = [4,5,6]
lista_C = lista_A + lista_B
Lista_D = lista_A.extend(lista_C)
print(lista_C)
print(Lista_D)
lista_A.extend(lista_B)
print(lista_A)


## list dentro de list ou tuplas....

salas = [

     #  0        1    
    ['maria', 'joao'],#   indice 0 

   #  0        1         
    ['regis', 'luana'],#   indice 1

     #  0        1 
    ['carlos', 'victor', (0, 1, 2, 3)],#   indice 2

     #  0        1 
    ['rian', 'Dias'],#   indice 3
]
print(salas[3])
print(salas[3][0])

print(salas[2][2]) # tuple 
print(salas[2][2][2]) # tuple //  o numero 2 da tupla

for sala in salas:
    print(f'a sala é: {sala}')