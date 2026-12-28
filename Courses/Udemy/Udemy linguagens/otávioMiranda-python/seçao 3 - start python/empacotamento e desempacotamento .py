# Desempacotamento  - *resto(*_)

# nomes = ['Joao', 'ana', 'felipe', 'maria']
# nome1, nome2, nome3, nome4 = nomes
# print(nome2) # ana

# nome1, nome2, nome3, nome4 = ['Joao', 'ana', 'felipe', 'maria']
# print(nome2) # ana

nome1,nome2, *resto = ['Joao', 'ana', 'felipe', 'maria']
print(nome2) # ana


_, name2_, *_ = ['Joao', 'ana', 'felipe', 'maria'] 
print(name2_) #