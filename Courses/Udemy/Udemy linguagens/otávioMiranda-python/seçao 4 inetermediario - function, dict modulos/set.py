'''
set - conjuntos em python

set sao mutaveis, porem aceitam apenas tipos imutaveis como valor interno
set sao iteraveis
'''

s1  = set()

s2 = {'Luiz', 1,2,3,4}
print(s2, type(s2))


s3 = {1, 3, 3 ,3 ,3 ,3 ,1}
print(s3) # sets eliminam valores duplicados / {1,3}


# exemplo de remoçao : transforma lista em set, e retorna para list
s4 = [1,2,3,3,3,3,1]
s4_1 = set(s4) # 1,3
s4_2 = list(s4_1) 
print(s4_2) #[1, 2, 3]


string_set = set('Rian')
print(string_set) # sets nao garantem ordem



''''Metods'''
set_1 = set()
set_1.add(1)
set_1.update(('ola mundo', 2,3,4))
set_1.discard(4) # descarta
print(set_1)
set_1.clear() # limpa
print(set_1)


'''Operation'''

set_one = {1,2,3}
set_two = {4,5,6}
set_three = set_one | set_two # &
print(set_three)