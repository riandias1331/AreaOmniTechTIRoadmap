# ==========================
# FUNÇÕES EM PYTHON
# ==========================

# 1. Função básica (def, return, argumentos)
def soma(a, b):
    """Retorna a soma de dois números."""
    return a + b

print(soma(3, 5))  # Saída: 8

# 2. Função lambda (função anônima, geralmente usada para funções simples)
soma2 = lambda a, b: a + b
print(soma2(3, 5))  # Saída: 8

# 3. Argumentos padrão (default arguments)
def saudacao(nome, saudacao="Olá"):
    """Retorna uma saudação personalizada."""
    return f"{saudacao}, {nome}!"

print(saudacao("Maria"))              # Saída: Olá, Maria!
print(saudacao("João", "Bom dia"))    # Saída: Bom dia, João!

# 4. Escopo de variáveis
def exemplo_escopo():
    x = 10  # Variável local
    print("Dentro da função:", x)

x = 5  # Variável global
exemplo_escopo()  # Saída: Dentro da função: 10
print("Fora da função:", x)  # Saída: Fora da função: 5

# 5. Tratamento de erros (try, except)
def calculator():
    try:
        num1 = float(input("Digite o primeiro número: "))
        num2 = float(input("Digite o segundo número: "))
        operacao = input("Digite a operação (+, -, *, /): ")

        if operacao == '+':
            resultado = num1 + num2
        elif operacao == '-':
            resultado = num1 - num2
        elif operacao == '*':
            resultado = num1 * num2
        elif operacao == '/':
            if num2 == 0:
                raise ValueError("Divisão por zero não é permitida.")
            resultado = num1 / num2
        else:
            raise ValueError("Operação inválida.")

        print(f"Resultado: {resultado}")
    except ValueError as e:
        print(f"Erro: {e}")

# Descomente para testar interativamente:
# calculator()

# 6. Funções com número variável de argumentos
def soma_varios(*args):
    """Soma qualquer quantidade de números."""
    return sum(args)

print(soma_varios(1, 2, 3, 4))  # Saída: 10

# 7. Funções como objetos (podem ser passadas como argumento)
def aplicar_operacao(a, b, operacao):
    return operacao(a, b)

print(aplicar_operacao(2, 3, soma))  # Saída: 5
print(aplicar_operacao(2, 3, lambda x, y: x * y))  # Saída: 6

# DICA: Funções são blocos reutilizáveis, facilitam a organização e manutenção do código.