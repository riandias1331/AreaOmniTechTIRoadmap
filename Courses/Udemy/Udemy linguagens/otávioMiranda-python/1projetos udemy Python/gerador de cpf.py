'''
cpf : 746.824.890-70
colete a soma dos 9 dígitos do cpf
multiplicando cada um dos valores por uma contagem regressiva começando de 10

Ex: 746.824.890-70 (746.824.890-70)
    10  9  8  7  6  5  4  3  2  
    7   4  6  8  2  4  8  9  0
    70  36 48 56 12 20 32 27 0   

somar todos os resultados
70+36+48+56+12+20+32+27+0  
multiplicar o resultado anterior por 10
301 * 10 = 3010
obter o resto da divisao da conta anterior por 11
se o resultado anterior for maior que 9:
    o resultado é 0
o contrario: 
    o resultado e o valor da conta

o primeiro digito do cpf é 7

'''
print('gerador cpf')

cpf = '74682489070'
nove_digitos = cpf[:9]
contador_regressivo_1 = 10

resultado_1 = 0
for digito_1 in nove_digitos:
    resultado_1 += int(digito_1) * contador_regressivo_1
    contador_regressivo_1 -= 1
digito_1 = ((resultado_1 * 10) % 11)
digito_1 = digito_1 if digito_1 <= 9 else 0
print(digito_1)



print('')
print('Calculo do segundo dígito do cpf')
'''
Calculo do segundo dígito do cpf
cpf: 746.824.890-70
colete a soma dos 9 primeiros digitos do cpf, 
MAIS O PRIMEIRO DIGITO,
multiplicando cada um dos valores por uma contagem regressiva começando de 11

ex:  746.824.890-70 (746824890)

    11  10  9  8  7  6  5  4  3  2  
    7   4   6  8  2  4  8  9  0  7 <- primeiro digito
    77  40 54 64 14 24 40 36  0  14

    somar todos os resultados:
    77+40+54+64..... +14 = 363
    multiplicar o resultado por 10: 363 8 10 = 3630
    obter o resto da divisao da conta por 11: 3630 % 11 = 0
    
    se o resultado for maior que 9:
        resultado é 0
    o contrario:
        resultado e o valor da conta
    
o segundo digito do cpf é 0


'''


cpf = '74682489070'
nove_digitos = cpf[:9]
contador_regressivo_1 = 10

resultado_2 = 0
for digito_2 in nove_digitos:
    resultado_2 += int(digito_2) * contador_regressivo_1
    contador_regressivo_1 -= 1
digito_2 = ((resultado_2 * 10) % 11)
digito_2 = digito_2 if digito_2 <= 9 else 0


dez_digitos = nove_digitos + str(digito_2)
contador_regressivo_2 = 11

resultado_3 = 0
for digito_2 in dez_digitos:
    resultado_3 += int(digito_2) * contador_regressivo_2 
    contador_regressivo_2 -= 1
digito_2(resultado_3 * 10) % 11
digito_2 = digito_1 if digito_1 <= 9 else 0
print(digito_2)