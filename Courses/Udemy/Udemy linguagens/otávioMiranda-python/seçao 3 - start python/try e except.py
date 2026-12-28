#try -> tentar executar o erro
#exept -> ocorreu algum erro ao tentar

numero_str = input('vou dobrar o numero que vc digitar:   ')

try:
    numero_float = float(numero_str)
    print(f'o dobro de {numero_str} é {numero_float * 2}')
except:
    print('isso nao e um numero')