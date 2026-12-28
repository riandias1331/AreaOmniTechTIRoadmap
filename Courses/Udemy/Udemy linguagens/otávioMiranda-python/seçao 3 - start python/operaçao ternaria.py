'''
Operaçao ternaria (condicional com uma linha) {
<valor> if <condiçao> else <outro valor>
}
'''
#print('Valor' if True else 'outro valor')

condiçao = True
variavel  = 'Valor' if condiçao else 'outro valor'
print(variavel)


digito = 9 
novo_digito = digito if digito <= 9 else 0
novo_digito = 0 if digito > 9 else digito
print(novo_digito)