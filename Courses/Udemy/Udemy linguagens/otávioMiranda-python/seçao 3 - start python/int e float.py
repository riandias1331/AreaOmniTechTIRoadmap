numero_inteiro = 10
numero_float  = 10.10

print(type(numero_inteiro), type(numero_float)) #<class 'int'> <class 'float'>

# conversao de tipos, coerçao # str, bool, int, float

numero1 = 100.29288
print(int(numero1)) # => 100
numero2 = 98
print(float(numero2))# => 98.0


print(int('10') + 23)
print(float('33') + 50) #83.0


###


numero_3 = 0.1
print(f'{numero_3:.2f}') # 0.1 + 0 = 010

print(round(numero_3, 2))

import decimal

numero_4 = decimal.Decimal(0.1)