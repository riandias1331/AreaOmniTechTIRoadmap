'''
'''

list1 = [
    {'nome': 'Rian', 'sobrenome': 'Dias'},
    {'nome': 'ian', 'sobrenome': 'Pereira'},
    {'nome': 'lucas', 'sobrenome': 'Silva'},
]

# def ordena(item):
#     return item ['sobrenome']


# list1.sort(key=lambda item: item['nome'])


# for item in list:
#     print(item)

def executa(function1, args):
    return function1(*args)

def soma(x, y): 
    return x + y

print(
    executa(
        lambda x , y: x + y,
        2, 3
    ),
    executa(2, 3),
    soma(2,3)
)