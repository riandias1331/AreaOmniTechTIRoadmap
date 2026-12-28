##isInstance -> para saber se o objeto e de determinado tipo

lista = [1, 2, 3.4, True, [9,8,7,6], (5,6,7), {'nome': 'luiz'} ]

for item in lista:
    print(item, isinstance(item, set))

'''
1 False
2 False
3.4 False
True False
[9, 8, 7, 6] False
(5, 6, 7) False
{'nome': 'luiz'} False
'''


for item2 in lista:
    if isinstance(item, set): # se for do tipo set
        item.add(5)
        print(item, isinstance(item2, set))


    if isinstance(item, str): # se for do tipo set
        print(item.upper(), isinstance(item2, set))
