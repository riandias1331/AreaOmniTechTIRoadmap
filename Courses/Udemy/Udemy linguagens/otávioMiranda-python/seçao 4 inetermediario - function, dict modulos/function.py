def somar(x, y):
    return x + y

print(somar(10, 18))


def multiplo (numero, multiplo):
    resultado = numero % multiplo == 0
    print(f'o numero {numero} é multiplo de {multiplo}?')

    print(resultado)
multiplo(15, 7)
