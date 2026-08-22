#for
for i in range(10):
    print(i)


#while
i = 0
while i < 10:
    print(i)
    i += 1


# ==========================
# LAÇOS DE REPETIÇÃO EM PYTHON
# ==========================

# 1. FOR
# Usado para percorrer sequências (listas, strings, ranges, etc.)
print("Exemplo com for:")
for i in range(10):
    print(i)  # Imprime de 0 a 9

# Percorrendo uma lista
frutas = ["maçã", "banana", "laranja"]
for fruta in frutas:
    print("Fruta:", fruta)

# Exemplo: iterando sobre uma string
nome = "Rian"   
for letra in nome:
    print("Letra:", letra)  # Imprime cada letra da string


# 2. WHILE
# Executa enquanto a condição for verdadeira
print("\nExemplo com while:")
i = 0
while i < 10:
    print(i)
    i += 1  # Não esqueça de atualizar a variável para evitar loop infinito

# Exemplo: lendo até o usuário digitar 'sair'
# (Descomente para testar interativamente)
# while True:
#     comando = input("Digite algo (ou 'sair' para parar): ")
#     if comando == "sair":
#         break
#     print("Você digitou:", comando)

# 3. DICAS IMPORTANTES
# - Use for quando souber o número de repetições ou quiser percorrer uma coleção.
# - Use while quando não souber quantas vezes vai repetir (condição dinâmica).
# - O comando break encerra o laço antes do fim.
# - O comando continue pula para a próxima iteração.

# Exemplo de break e continue:
print("\nExemplo de break e continue:")
for i in range(10):
    if i == 5:
        break  # Sai do laço quando i == 5
    if i % 2 == 0:
        continue  # Pula os números pares
    print("Ímpar menor que 5:", i)

# 4. LAÇOS ANINHADOS
# Laços dentro de laços, úteis para matrizes ou tabelas         
print("\nExemplo de laços aninhados:")
for i in range(3):  # Laço externo 
    for j in range(2):  # Laço interno
        print(f"i: {i}, j: {j}")  # Imprime combinações de i e j    
# - Útil para trabalhar com matrizes ou tabelas'