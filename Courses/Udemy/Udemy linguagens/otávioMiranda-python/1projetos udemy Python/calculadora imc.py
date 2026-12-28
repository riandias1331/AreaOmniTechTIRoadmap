print('seu nome:')
nome = input()
print('seu sobrenome:')
sobrenome = input()

print('digite seu peso')
peso = int(input(''))
print('digite sua altura')
altura = float(input())

resultado_imc = peso / altura ** 2
print(f'{nome} {sobrenome} pesa {peso}, mede {altura}, e seu imc e de {resultado_imc}')