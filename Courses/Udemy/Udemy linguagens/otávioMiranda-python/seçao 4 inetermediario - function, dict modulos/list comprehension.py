'''

'''

lista = []
for list in range(10):
    lista.append(list)

lista = [list for list in range(10)]
print(lista)

#mapeamento de dados

produtos = [
    {'nome': 'p1', 'preço': 200},
    {'nome': 'p3', 'preço': 300},
    {'nome': 'p4', 'preço': 2000},
]


novos_produtos = [
    {**produtos, 'preço': produtos['preço'] * 1.05 }
    if produtos['preço'] > 20 else {**produtos}
    for produto in produtos
        
        
]

####




list2 = [n for n in range(10)]
print(list2)

#### Diconario comprehension e set comprehension

produto = {
    'nome': 'Caneta azul',
    'preço': 2.5,
    'categorias': 'escritorio'
}


dc  = {
    chave: valor
    for chave, valor
    in produto.items()

}


# list comprehension com mais de um for

lista3 = []

for x in range(3):
    for y in range(3):
        lista3.append((x,y))
lista3 = [
    x
    for x in range(3)
    for y in range(3)
]
print(lista3)