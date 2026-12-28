'''
Higher Order Functions -> Funçoes de primeira classe

funçoes que podem receber e/ou retornar outras funçoes

'''

def saudaçao(msg, nome):
    return f'{msg}, {nome}'

def executa(funçao, *args):
    return funçao(*args)


saudaçao_2 = saudaçao

v = executa(saudaçao, 'Bom Dia')
#b = saudaçao('Bom Dia')
#print(b)
print(v)



