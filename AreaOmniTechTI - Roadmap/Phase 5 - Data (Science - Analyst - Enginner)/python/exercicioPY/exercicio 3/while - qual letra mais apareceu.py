frase = 'o python é uma linguagem de programaçao ' \
    'multiparadigma.' \
    'python foi criado por guido van Rossum.'

#print(frase)
#print(frase.count('python')) # contou as palavras python

i = 0
apareceu_mmais_vezes = 0
letra_mmais_vezes = 0

while i < len(frase):
    letra_atual = frase[i]
    quantas_vezes_letra_apareceu = frase.count(letra_atual)

    if apareceu_mmais_vezes > quantas_vezes_letra_apareceu:
         apareceu_mmais_vezes = quantas_vezes_letra_apareceu  
        

    print(letra_atual, quantas_vezes_letra_apareceu)
    i += 1