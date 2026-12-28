''''
tipo Tuple -> lista imutavel 
'''

tupla = (1, 2, 3)
print(type(tupla), 'Tuple')  #<class 'tuple'>

nomes = 'maria', 'joao', 'pedro'
#nomes[0] = 'outro' ## nao funciona
#print(nomes) 
print(type(nomes)) # tuple



# list dentro de tuple ou vice e versa
salas = (

     #  0        1    
    ['maria', 'joao'],#   indice 0 

   #  0        1         
    ['regis', 'luana'],#   indice 1

     #  0        1 
    ['carlos', 'victor', (0, 1, 2, 3)],#   indice 2

     #  0        1 
    ['rian', 'Dias'],#   indice 3
)
print(salas[3]) # [rian, dias]
print(salas[3][0]) #rian

print(salas[2][2]) # tuple 
print(salas[2][2][2]) # tuple //  o numero 2 da tupla

for sala in salas:
    print(f'a sala é: {sala}')

