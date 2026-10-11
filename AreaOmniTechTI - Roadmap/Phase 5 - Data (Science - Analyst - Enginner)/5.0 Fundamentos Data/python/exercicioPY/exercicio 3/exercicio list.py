'''
exiba o indice da lista

exemplo:

0 maria
1 helena
2 luiz
'''

lista = ['maria', 'helena', 'luiz']
lista.append('Rian') # adciona no ultimo indice
indices = range(len(lista))

for indice in indices:

    print(indice, lista[indice], type(lista[indice]))


####################################################################

lista2 = ['maria', 'helena', 'luiz'] 
lista.append('Joao')

lista_enumerada = enumerate(lista2, start=0)

for item in lista_enumerada:
    print(item)