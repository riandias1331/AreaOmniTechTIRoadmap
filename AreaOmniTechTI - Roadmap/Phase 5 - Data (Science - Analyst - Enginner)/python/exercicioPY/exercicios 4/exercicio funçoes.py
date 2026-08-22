'''
crie uma funçao que multiplica todos os argumentos 

# nao nomeados recebidos
# retorne o total para uma variavel e mostre o valor da variavel


# crie uma funçao que fala se o numero e impar ou par e retorne se é ou nao
'''

def function(n, y):
    multiplica = n * y
    print(multiplica)

    if multiplica % 2 == 0:
        return 'Numero Par'
    else:
        return 'Numero Impar'

print(function(100, 555))



def multiply(*args):
    total = 1

    for number in args:
        total *= number
    return total

multiplication = multiply(1, 2, 3, 4 ,5, 6, 7)
print(multiplication)