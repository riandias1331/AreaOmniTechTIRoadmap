# criar fun;ao que multiplica (duplica, triplica e quadruplica) o numero recebido como parametro

def duplicar(n):
    return n * 2

def triplicar(n):
    return n  * 3

def quadruplicar(n):
    return n * 4

print(duplicar(2))
print(triplicar(3))
print(quadruplicar(4))




def multiplicar(multiplicando, multiplicador):
    return multiplicando * multiplicador

n1 = multiplicar(10, 10)
print(n1)

####

def criar_multiplicador(multiplicador):
    def multiplicar(numero):
        return numero * multiplicador
    return multiplicar

duplicar = criar_multiplicador(2)
triplicar = criar_multiplicador(3)
quadruplicar = criar_multiplicador(4)

print(duplicar(2))
print(triplicar(2))
print(quadruplicar(2))