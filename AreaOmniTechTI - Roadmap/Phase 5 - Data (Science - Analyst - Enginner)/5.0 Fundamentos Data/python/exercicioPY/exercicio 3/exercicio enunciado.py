#digite um numero inteiro(se for float informe um erro) e imprima se ele e par ou impar)
#faça um programa que de um bom dia, boa tarede e boa noite




#
entrada = input('numero inteiro:  ')

if entrada.isdigit():
    entrada_int = int(entrada)
    par_impar = entrada % 2 == 0
    par_impar_texto = 'impar'
    
    if par_impar:
        par_impar_texto = 'par'

    print(f"o numero {entrada_int} é {par_impar_texto}")
else:
    print('voce nao digitou um numero inteiro')    

#################
print('proximo')    
#################

nome = input('qual o seu nome?  ')
que_horas_sao = input(f'que horas sao{nome}?:  ')

if que_horas_sao > 0 and que_horas_sao < 11:
    print('bom dia')
elif que_horas_sao > 11 and que_horas_sao < 17:
    print('boa tarde')
elif que_horas_sao > 18 and que_horas_sao < 23:
    print('boa noite')

