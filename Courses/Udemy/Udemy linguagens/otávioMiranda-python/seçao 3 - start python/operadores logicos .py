''' Tabela verdade
 and, not, or
'''
# and

entrada = input('[E]ntrar [S]air: ')
#print(entrada)
senha_digitada = input('Senha:  ')

senha_permitida = 1234
#if entrada == 'E' or entrada == 'e' and senha_digitada == senha_permitida:
if (entrada == 'E' or entrada == 'e') and senha_digitada == senha_permitida:
    print('entrar')
else:
    print('sair')    

if not senha_digitada:
    print('voce nao digitou nada')    

# tabela_verdade :

print(True and True) # retorna True
print(True and True and False) # retorna false
print(True and False) # retorna false
print(False and False) # retorna false

print(True or True) # retorna True
print(True or True or False) # retorna True
print(True or False) # retorna True
print(False or False) # retorna False

print(not True) # false
print(not False) # True

print('R' in 'Rian','' 'sim, R esta em Rian') #True
print('G' in 'Rian') #False

# r nao esta entre  'rian'
print('R' not in 'Rian','' 'nao, R esta em Rian') #True