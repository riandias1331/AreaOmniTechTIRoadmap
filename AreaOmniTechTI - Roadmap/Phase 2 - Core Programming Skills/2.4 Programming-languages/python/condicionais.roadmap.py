idade = 18
if idade >= 18:
    print("Você é maior de idade.")
else:
    print("Você é menor de idade.")

print('entrar ou sair')
entrada = input()


if entrada == 'entrar':
    print('entrou do sistema')
elif entrada == 'sair':
    print('voce saiu do sistema')
else:
    print('voce nao digitou nem entrar ou sair')

    

condiçao = True

if condiçao:
    print('codigo if')

print('fora else')



# digito = digito if digito <= 9 else 0



# exemplos
## if numeros_validos is None: 
##if letra_digitada in palavra_secreta: # letra digitada esta na palavra secreta
##if operador not in operadores_permitidos: 3letra digitada nao esta na palavra secreta



###

def e_adulto(idade):
    print('Adulto' if idade >= 18 else 'de menor')

print(e_adulto(19))    