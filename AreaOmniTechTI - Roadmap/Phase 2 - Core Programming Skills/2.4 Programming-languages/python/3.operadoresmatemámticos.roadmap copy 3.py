soma = 10 + 5
subtracao = 10 - 5
multiplicacao = 10 * 5
divisao = 10 / 5
modulo = 10 % 3

def arithmetics(a, b):
    """
    Retorna uma tupla com os resultados dos operadores aritméticos:
    (a + b, a - b, a * b, a / b, a // b, a % b, a ** b)
    """
    return (a + b, a - b, a * b, a / b, a // b, a % b, a ** b)

# Operadores aritméticos em Python
# Exemplo de uso:
print(arithmetics(10, 3))  
# Saída: (13, 7, 30, 3.3333333333333335, 3, 1, 1000)


# /

adiçao = 10 + 10
print('ad', adiçao)

subtraçao = 29 - 15
print('sub', subtraçao)

multiplicaçao = 30 * 55
print('mult', multiplicaçao)

divisao = 40 / 20 #float
divisao_int = 40 // 20
print('div float', divisao , ', div int', divisao_int) 

exponenciaçao = 2 ** 8 # elevado
print('exponeciaçao', exponenciaçao)

modulo = 25 % 5 # resto divisao
print('modulo', modulo)

# parenteses, **, *, * / // %,   +-

conta_1 = 1 + 1 ** 5 + 5
print(conta_1)