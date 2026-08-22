def conditionals(a, b):
    """
    Retorna uma tupla com os resultados dos operadores condicionais:
    (a == b, a != b, a > b, a < b, a >= b, a <= b)
    """
    return (a == b, a != b, a > b, a < b, a >= b, a <= b)

# Operadores condicionais em Python
# Exemplo de uso:
print(conditionals(10, 3))  
# Saída: (False, True, True, False, True, False)
print(conditionals(5, 5))   
# Saída: (True, False, False, False, True, True)


'''
> maior
< menor
<= menor igual
>= maior igual
== igual
!= diferente

'''

print(10 > 2)
print(10 < 2)
print(10 <= 2)
print(10 >= 2)
print(10 != 2)
print(10 == 2)

# Operadores de comparação em Python
# Exemplo de uso:
def comparison(a, b):
    """
    Retorna uma tupla com os resultados dos operadores de comparação:
    (a > b, a < b, a >= b, a <= b, a == b, a != b)
    """
    return (a > b, a < b, a >= b, a <= b, a == b, a != b)