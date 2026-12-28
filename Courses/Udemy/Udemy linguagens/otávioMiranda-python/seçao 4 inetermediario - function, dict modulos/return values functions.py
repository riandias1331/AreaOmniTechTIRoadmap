# retorno de valores

def soma(x, y):
    print('antes return')
    return x + y
    print('depois return// stop code')


soma1 = soma(11, 233)
soma2 = soma(11, 233)

print(soma1 + soma2)



def soma2(x, y):
    if x > y:
        return 10, 20
    if x == y:
        return 10
    return x + y
print(soma2(10, 2))
print(soma2(10, 10))
print(soma2(2, 20))