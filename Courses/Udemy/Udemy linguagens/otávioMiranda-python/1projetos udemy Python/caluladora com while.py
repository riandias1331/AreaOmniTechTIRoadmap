'''Calculadora com while'''

while True:
    numero1 = input('Digite um numero: ')
    operador = input('Digite um operador: ')
    numero2 = input('Digite um numero: ')
    

    numeros_validos = None

    num1_float = 0
    num2_float = 0

    try:
        num1_float = float(numero1)
        num2_float = float(numero2)
        numeros_validos = True
    except:
        numeros_validos = None


    if numeros_validos is None:
        print('Um ou ambos digitados os numeros sao invalidos')
        continue

    operadores_permitidos = '+-*/'

    if operador not in operadores_permitidos:
        print('operador invaldo')
        continue
    if len(operador) > 1:
        print('Digite apenas um operador')
        continue

    # if operador == '+':
    #    resultado = numero1 + numero2
    #    print(f'o resultado é {resultado}')
    # if operador == '-':
    #    resultado = numero1 - numero2
    #    print(f'o resultado é {resultado}')
    # if operador == '*':
    #    resultado = numero1 * numero2
    #    print(f'o resultado é {resultado}')
    # if operador == '/':
    #    resultado = numero1 / numero2
    #    print(f'o resultado é {resultado}')

    if operador == '+':
        print  ('o resultado é', numero1 + numero2)
    elif operador == '-':
        print ('o resultado é', numero1 - numero2)
    elif operador == '*':
        print ('o resultado é', numero1 * numero2)
    elif operador == '/':
        print ('o resultado é', numero1 / numero2)
    else:
        print('error')    
         
    
    #\#############
    #print('')
    sair = input('Quer Sair[S]im: ').lower().startswith('s')
    print(sair)

    if sair is True:
        break