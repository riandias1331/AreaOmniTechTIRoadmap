senha = '123456'
senha_digitada = ''
repetiçoes = 0

while senha_digitada != senha:
    senha_digitada = input(f'Digite aqui sua senha. repetições:{repetiçoes}.   ')
    
    repetiçoes += 1

    if senha_digitada == senha:
        print('login efetuado com sucesso!')
        break
    if repetiçoes == 10:
        print('excesso de tentativas')
        break
print(f'total de repetiçoes: {repetiçoes}')

