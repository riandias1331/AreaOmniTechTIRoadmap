'''

'''
#

nome = 'Rian'
print(nome[0])#r
sobrenome = 'Dias'
print(f'nome: {nome}, sobrenome: {sobrenome}')
print(type(nome), type(sobrenome)) #<class 'str'> <class 'str'>

texto = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry'

# conversao de tipos, coerçao # str, bool, int, float
print(str(1) + 'b') # 1b

numero_jogador = 10
print(str(numero_jogador)+ ' ' + 'Rian Dias') # 10 Rian Dias


a = 'a'
b = 'b'

#formato = 'a={AAAA} b={BBBB}'.format(a, b)

letras = len('Rian') # contar letras
print(letras)


# metodos -> 

frase = 'a principal frase da programaçao: hello, world!'
lista_de_palavras1 = frase.split()#['a', 'principal', 'frase', 'da', 'programaçao:', 'hello,', 'world!']
lista_de_palavras = frase.split(',')#['a principal frase da programaçao: hello', ' world!'] dividu a string
print(lista_de_palavras1) 
print(lista_de_palavras) 

##

s1 = str(12344)
print(s1, 'ijf')