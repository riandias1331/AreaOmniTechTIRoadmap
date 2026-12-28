'''
cuidado com dados mutaveis
= - copiado valor ()
= - aponta para o mesmo valor na memoria ()
'''

#aponta para o mesmo valor

lista_A = ['maria', 'joao']
lista_B = lista_A

lista_A[0] = 'Qualquer Coisa'
print(lista_B)



# metodo copy - separa as listas

lista_c = ['maria', 'joao']
lista_d = lista_c.copy()

lista_c[0] = 'Qualquer Coisa'
print(lista_d)