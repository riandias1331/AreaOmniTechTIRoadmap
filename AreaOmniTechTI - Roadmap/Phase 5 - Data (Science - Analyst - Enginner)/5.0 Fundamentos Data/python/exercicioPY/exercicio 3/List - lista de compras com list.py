'''
faça uma lista de compras com list
o usuario deve ter a possiblidade de inserir, apagar, e listar os valores da sua lista
Nao permita que o programa quebre com erros de indices inexistentes na lista 

'''
import os
print('selecione uma opçao')
list = []

while True:
    
    opçao = input('[i]nserir, [a]pagar, [l]istar: ')
    
    
    if opçao == 'i':
        os.system('clear')
        valor = input('valor: ')
        list.append(valor)

    elif opçao == 'a':
        indice_str = input(
            'Escolha o índice para apagar: '
        )

        try:
            indice = int(indice_str)
            del list[indice]
        except:
            print('não foi possivel apagar este indice')


    elif opçao == 'l':
        os.system('clear')
        print()  

    else:
        print('Error, coloque uma opçao valida!')
        continue


    if len(list) == 0:
        print('nada para listar')
    

    for i, valor in enumerate(list):
        print(i, valor)