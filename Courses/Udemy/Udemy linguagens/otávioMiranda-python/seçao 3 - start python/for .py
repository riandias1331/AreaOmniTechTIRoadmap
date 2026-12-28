'''
For = para

'''

texto = 'python '
novo_texto = ''

for letra in texto:
    print(letra)
    #print('')
    novo_texto += f'*{letra}'
    
print(novo_texto) #*p*y*t*h*o*n*

#################
''''
For + range
'''
# range (start, stop, step) # inicio, parar, etapa
# numeros = range(10)# numeros de 0 a 10
# numeros = range(5, 10) # numeros de 5 a 10
# numeros = range(5, 10, 2)
numeros = range(0, 50, 2) # pulando de 2 em 2

print(numeros, 'fgyftd')

for numero in numeros:
    print(numero)

for i in range(10): # 0 a 9
    if i == 2:
        print('pulou o 2')
        continue     
    if i == 8:
        print('pulou o 8')
        break   

    print(i)


list = ['rian', 'Ian', "Rei", "Ilza"]

for nome in list:
    print(nome, type(nome))


lista2 = ['maria', 'helena', 'luiz'] 
lista2.append('Joao')
lista_enumerada = enumerate(lista2, start=0)
for item in lista_enumerada:
    print(item)

