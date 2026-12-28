'''
args - argumentos nao nomeados
'''
# lembrete empacotamento =

x, y, *resto = 1, 2, 3, 4, 5
print(x,y, resto)


# def soma(*args):    
#     print(args, type(args))

# soma(1, 2, 3, 4, 5, 6)


def soma2(*args):   
    print(args) 
    total = 0

    for numero in args:
        
        total = total + numero
        

soma2(1, 2, 3, 4, 5, 6)
