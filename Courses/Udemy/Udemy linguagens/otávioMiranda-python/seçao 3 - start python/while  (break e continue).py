# while = (enquanto)
#loop infinito

senha = '123456'
senha_digitada = ''
repetiçoes = 0

while senha_digitada != senha:
    senha_digitada = input(f'sua senha esta incorreta. suas tentativas:{repetiçoes}')

    repetiçoes += 1
print(repetiçoes)
print('laço infinito')

#####

condiçao = True

while condiçao: # nunca vai terminar
    nome = input('qual o seu nome: ')
    print(f'Seu nome é {nome}')

    if nome == 'sair':
        break
print('acabou ')



contador = 0

while contador < 10:
    contador = contador + 1
    print(contador)
print('acabou')

## operadores de atribuiçao com operadores aritimeticos // = += -= *= /= //= **= %=


contador2 = 0
while contador2 < 20:
    contador2 = contador2 + 1

    if contador2 == 6: # pulou o 6
        continue

    if contador2 == 11: #para nao pular o 10
        #print(10)
        break
    print(contador2)
print('acabou')


## while + while

quant_linhas = 5
quant_colunas = 5

linha = 1

while linha <= quant_linhas:
    coluna = 1

    while coluna <= quant_colunas:
        print(f'{linha=} {coluna=}')
        coluna += 1 

    linha += 1
print('acabou') 


####

#       0123 4567 
nome = 'Rian Dias'

tamanho_nome = len(nome)

print(nome)
print(tamanho_nome)

nova_string = ''
indice = 0

while indice < len(nome):
    letra = nome[indice] 
    nova_string += f'*{letra}'
    indice += 1

print(nova_string)


########


texto = 'python'
i = 0
tamanho_string = len(texto)

while i < tamanho_string:
    print(texto[i], i)
    i += 1
    
