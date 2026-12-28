'''
True or False
'''
print(10 == 10) #True
print(5 > 19) #False

jogar_futebol = True
print(type(jogar_futebol)) #<class 'bool'>


# conversao de tipos, coerçao # str, bool, int, float
print(bool('comer')) #True 
print(bool('')) # False = string vazia e false



lista = []
dicionario = {}
conjunto = set()


def false (valor):
    'false' if not valor else 'true'

print(f'{lista=}', false(lista))