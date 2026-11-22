# 📘 0.1 — BASIC MATHEMATICS
## Fundamentos Matemáticos para Tecnologia da Informação

> **Objetivo:** construir uma base matemática sólida para programação, algoritmos, engenharia de software, ciência de dados, inteligência artificial e computação.
>
> **Nível:** Básico ao intermediário  
> **Pré-requisitos:** Nenhum  
> **Linguagem de programação utilizada nos exemplos:** Java  
> **Tópicos:** Arithmetic, Algebra, Functions and Graphs, Number Systems.

---

# 📚 SUMÁRIO

1. Introdução à Matemática para TI
2. Arithmetic — Aritmética
   - Conjuntos numéricos
   - Operações fundamentais
   - Ordem das operações
   - Frações e decimais
   - Potenciação e radiciação
   - Divisibilidade, números primos, MDC e MMC
   - Razão, proporção e porcentagem
3. Algebra — Álgebra
   - Variáveis, constantes e incógnitas
   - Expressões algébricas
   - Simplificação
   - Propriedades algébricas
   - Equações do primeiro grau
   - Equações do segundo grau
   - Inequações
   - Sistemas de equações
   - Produtos notáveis e fatoração
4. Functions and Graphs — Funções e Gráficos
   - Conceito de função
   - Domínio, contradomínio e imagem
   - Plano cartesiano
   - Função linear e afim
   - Função quadrática
   - Funções exponenciais e logarítmicas
   - Funções compostas e inversas
   - Gráficos e interpretação
5. Number Systems — Sistemas Numéricos
   - Sistema decimal
   - Sistema binário
   - Sistema octal
   - Sistema hexadecimal
   - Conversões entre bases
   - Operações binárias
   - Bits, bytes e representação de dados
   - Complemento de dois
6. Aplicações na Tecnologia da Informação
7. Exercícios e avaliações
8. Projetos práticos em Java
9. Checklist de domínio
10. Próximas etapas do roadmap

---

# 1. INTRODUÇÃO À MATEMÁTICA PARA TI

A matemática é uma das principais bases da computação. Ela permite compreender como os computadores representam informações, executam operações, processam dados e resolvem problemas.

Mesmo no desenvolvimento de aplicações web, mobile e sistemas corporativos, utilizamos conceitos matemáticos constantemente.

## 1.1 Onde a matemática é utilizada em TI?

| Área | Aplicação matemática |
|---|---|
| Programação | Operações, variáveis e expressões |
| Algoritmos | Lógica, sequências e cálculos |
| Engenharia de Software | Modelagem e resolução de problemas |
| Banco de Dados | Cálculos, agregações e estatística |
| Inteligência Artificial | Álgebra linear, cálculo e probabilidade |
| Machine Learning | Funções, otimização e estatística |
| Ciência de Dados | Estatística, funções e probabilidade |
| Computação Gráfica | Geometria, vetores e matrizes |
| Desenvolvimento de Jogos | Física, coordenadas e trigonometria |
| Redes de Computadores | Sistemas binários e conversões |
| Segurança da Informação | Teoria dos números e criptografia |

## 1.2 Os quatro pilares deste módulo

| Módulo | Objetivo |
|---|---|
| Arithmetic | Aprender a trabalhar com números e operações |
| Algebra | Compreender variáveis, expressões e equações |
| Functions and Graphs | Entender relações entre variáveis e gráficos |
| Number Systems | Compreender como computadores representam números |

---

# 2. ARITHMETIC — ARITMÉTICA

## 2.1 O que é aritmética?

A aritmética é o ramo da matemática que estuda os números e suas operações fundamentais.

Ela trabalha com adição, subtração, multiplicação, divisão, frações, potências, raízes e propriedades numéricas.

### Aplicações em programação

- Realizar cálculos.
- Manipular valores financeiros.
- Calcular médias.
- Trabalhar com contadores.
- Determinar porcentagens.
- Identificar números pares e ímpares.
- Criar algoritmos matemáticos.

## 2.2 Conjuntos numéricos

Os conjuntos numéricos classificam os diferentes tipos de números.

### Números naturais (ℕ)

São utilizados principalmente para contagem.

Exemplos:

`0, 1, 2, 3, 4, 5, 6...`

Aplicações:
- Quantidade de usuários.
- Número de produtos.
- Quantidade de arquivos.
- Contadores de sistemas.

### Números inteiros (ℤ)

Incluem números positivos, negativos e zero.

Exemplos:

`... -3, -2, -1, 0, 1, 2, 3...`

Aplicações:
- Temperaturas.
- Saldos negativos.
- Variações.
- Coordenadas.

### Números racionais (ℚ)

Podem ser representados por uma fração entre dois inteiros, com denominador diferente de zero.

Exemplos:

- 1/2
- 3/4
- 0,5
- 2,75
- -3

### Números irracionais (𝕀)

Não podem ser representados como uma fração exata entre dois inteiros.

Exemplos:

- π = 3,141592...
- √2 = 1,414213...

### Números reais (ℝ)

Reúnem os números racionais e irracionais.

### Relação entre conjuntos

`ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ`

Os números irracionais também pertencem aos reais, mas não aos racionais.

## 2.3 As quatro operações fundamentais

### Adição (+)

Representa a soma de valores.

`10 + 5 = 15`

Java:

```java
int resultado = 10 + 5;
```

### Subtração (-)

Representa a diferença entre valores.

`20 - 8 = 12`

Java:

```java
int resultado = 20 - 8;
```

### Multiplicação (*)

Representa uma soma repetida.

`5 × 4 = 20`

Java:

```java
int resultado = 5 * 4;
```

### Divisão (/)

Representa a distribuição de um valor em partes.

`20 ÷ 4 = 5`

Java:

```java
int resultado = 20 / 4;
```

## 2.4 Divisão inteira e módulo

Em programação, precisamos diferenciar divisão inteira de resto da divisão.

### Divisão inteira

```java
int resultado = 10 / 3;

System.out.println(resultado); // 3
```

Quando dois números inteiros são divididos usando tipos inteiros, a parte decimal é descartada.

### Módulo (%)

O operador `%` retorna o resto da divisão inteira.

```java
int resto = 10 % 3;

System.out.println(resto); // 1
```

Aplicação: verificar se um número é par ou ímpar.

```java
int numero = 10;

if (numero % 2 == 0) {
    System.out.println("Par");
} else {
    System.out.println("Ímpar");
}
```

## 2.5 Ordem das operações

A ordem convencional de prioridade é:

1. Parênteses.
2. Potenciação e radiciação.
3. Multiplicação e divisão.
4. Adição e subtração.

Operações de mesma prioridade são normalmente resolvidas da esquerda para a direita.

Exemplo:

`10 + 5 × 2`

Primeiro a multiplicação:

`10 + 10 = 20`

Com parênteses:

`(10 + 5) × 2 = 30`

Java:

```java
int a = 10 + 5 * 2; 
int b = (10 + 5) * 2;

System.out.println(a); // 20
System.out.println(b); // 30
```

## 2.6 Frações

Uma fração representa uma parte de um todo.

Exemplo:

`3/4`

- Numerador: 3.
- Denominador: 4.

### Adição de frações

Denominadores iguais:

`2/5 + 1/5 = 3/5`

Denominadores diferentes:

`1/2 + 1/3 = 3/6 + 2/6 = 5/6`

### Subtração

`3/4 - 1/4 = 2/4 = 1/2`

### Multiplicação

Multiplicamos os numeradores e os denominadores:

`2/3 × 3/4 = 6/12 = 1/2`

### Divisão

Multiplicamos a primeira fração pelo inverso da segunda:

`2/3 ÷ 1/4 = 2/3 × 4/1 = 8/3`

## 2.7 Números decimais

São números que possuem casas decimais.

Exemplos:

- 1,5
- 2,75
- 10,99
- 0,125

Em Java, os principais tipos numéricos incluem:

| Tipo | Descrição |
|---|---|
| int | Inteiros |
| long | Inteiros de maior capacidade |
| float | Números de ponto flutuante |
| double | Ponto flutuante com maior precisão que float |
| BigDecimal | Representação decimal com precisão controlada |

**Importante:** `float` e `double` utilizam representação binária de ponto flutuante e podem apresentar pequenas imprecisões em cálculos decimais.

Para cálculos financeiros em Java, normalmente utilizamos `BigDecimal`.

```java
import java.math.BigDecimal;

public class Financeiro {
    public static void main(String[] args) {
        BigDecimal valor1 = new BigDecimal("10.50");
        BigDecimal valor2 = new BigDecimal("5.25");

        BigDecimal total = valor1.add(valor2);

        System.out.println(total);
    }
}
```

## 2.8 Potenciação

Potenciação representa uma multiplicação repetida.

`2³ = 2 × 2 × 2 = 8`

Elementos:

- Base: 2.
- Expoente: 3.
- Potência: 8.

Propriedades:

- `a¹ = a`
- `a⁰ = 1`, para a diferente de zero.
- `aᵐ × aⁿ = aᵐ⁺ⁿ`
- `aᵐ ÷ aⁿ = aᵐ⁻ⁿ`, para a diferente de zero.
- `(aᵐ)ⁿ = aᵐⁿ`

Java:

```java
double resultado = Math.pow(2, 3);

System.out.println(resultado); // 8.0
```

## 2.9 Radiciação

É uma operação relacionada à potenciação.

Exemplo:

`√25 = 5`

Porque:

`5 × 5 = 25`

Java:

```java
double resultado = Math.sqrt(25);

System.out.println(resultado); // 5.0
```

## 2.10 Divisibilidade

Um número é divisível por outro quando a divisão resulta em um número inteiro, sem resto.

Exemplos:

- 10 é divisível por 2.
- 15 é divisível por 3.
- 20 é divisível por 5.

Critérios úteis:

| Divisor | Critério |
|---|---|
| 2 | Termina em 0, 2, 4, 6 ou 8 |
| 3 | A soma dos algarismos é divisível por 3 |
| 5 | Termina em 0 ou 5 |
| 10 | Termina em 0 |
| 9 | A soma dos algarismos é divisível por 9 |

## 2.11 Números primos

Um número primo é um número natural maior que 1 que possui exatamente dois divisores positivos: 1 e ele mesmo.

Exemplos:

`2, 3, 5, 7, 11, 13, 17, 19...`

O número 2 é o único número primo par.

Aplicações:
- Criptografia.
- Teoria dos números.
- Algoritmos.
- Segurança da informação.

## 2.12 MDC — Máximo Divisor Comum

É o maior divisor comum entre dois ou mais números.

Exemplo:

`MDC(12, 18) = 6`

Divisores de 12: 1, 2, 3, 4, 6, 12.

Divisores de 18: 1, 2, 3, 6, 9, 18.

Maior divisor comum: 6.

## 2.13 MMC — Mínimo Múltiplo Comum

É o menor múltiplo positivo comum entre dois ou mais números.

Exemplo:

`MMC(4, 6) = 12`

Múltiplos de 4: 4, 8, 12, 16...

Múltiplos de 6: 6, 12, 18...

Menor múltiplo comum: 12.

## 2.14 Razão e proporção

### Razão

É a comparação entre duas quantidades por meio de uma divisão.

Exemplo:

Uma turma possui 20 homens e 10 mulheres.

Razão entre homens e mulheres:

`20/10 = 2`

### Proporção

É a igualdade entre duas razões.

`2/4 = 3/6`

Propriedade fundamental:

`a/b = c/d`

Então:

`a × d = b × c`

## 2.15 Regra de três

Utilizada para resolver problemas envolvendo grandezas proporcionais.

Exemplo:

Se 2 computadores custam R$ 4.000, quanto custam 5 computadores, considerando o mesmo preço unitário?

| Computadores | Preço |
|---|---:|
| 2 | R$ 4.000 |
| 5 | X |

`2X = 5 × 4000`

`X = 20000 / 2`

`X = R$ 10.000`

## 2.16 Porcentagem

Porcentagem representa uma parte de 100.

Exemplo:

`20% = 20/100 = 0,20`

Cálculo:

20% de 500:

`500 × 0,20 = 100`

### Aumento percentual

Produto de R$ 100 com aumento de 10%:

`100 × 1,10 = 110`

### Desconto percentual

Produto de R$ 100 com desconto de 15%:

`100 × 0,85 = 85`

Aplicações:
- Sistemas financeiros.
- E-commerce.
- Descontos.
- Impostos.
- Relatórios e indicadores.

---

# 3. ALGEBRA — ÁLGEBRA

## 3.1 O que é álgebra?

Álgebra é o ramo da matemática que utiliza letras, símbolos e números para representar valores e relações matemáticas.

Enquanto a aritmética trabalha principalmente com números conhecidos, a álgebra também trabalha com valores desconhecidos ou variáveis.

Exemplo:

`x + 5 = 10`

O objetivo é descobrir o valor de `x`.

Resultado:

`x = 5`

### Aplicações em TI

- Variáveis em programação.
- Expressões matemáticas.
- Fórmulas.
- Algoritmos.
- Modelagem de problemas.
- Funções.
- Otimização.
- Inteligência artificial.

## 3.2 Variáveis, constantes e incógnitas

### Variável

Representa um valor que pode mudar.

Exemplo:

`x = 10`

Em programação:

```java
int idade = 21;
idade = 22;
```

### Constante

Representa um valor que não deve ser alterado durante a execução.

```java
final double PI = 3.14159;
```

### Incógnita

É um valor desconhecido que precisamos descobrir.

Exemplo:

`x + 5 = 15`

`x = 10`

## 3.3 Expressões algébricas

São expressões matemáticas que possuem números, variáveis e operações.

Exemplos:

- `x + 5`
- `2x + 3`
- `3a - 2b`
- `x² + 2x + 1`

Elementos:

Na expressão `3x + 5`:

- 3: coeficiente.
- x: variável.
- 5: termo constante.

## 3.4 Termos semelhantes

Termos semelhantes possuem as mesmas variáveis elevadas aos mesmos expoentes.

Exemplo:

`3x + 5x = 8x`

Outro exemplo:

`4a + 2b + 3a - b`

Resultado:

`7a + b`

Não podemos somar diretamente `3x` com `3y`, pois são termos diferentes.

## 3.5 Simplificação de expressões

Simplificar significa reescrever uma expressão de maneira mais simples, mantendo seu valor.

Exemplo:

`2x + 3x + 5 - 2`

Resultado:

`5x + 3`

Outro exemplo:

`3(x + 2)`

Aplicando a distributiva:

`3x + 6`

## 3.6 Propriedades algébricas

### Comutativa

A ordem pode ser alterada na adição e multiplicação.

`a + b = b + a`

`a × b = b × a`

### Associativa

A forma de agrupar pode ser alterada na adição e multiplicação.

`(a + b) + c = a + (b + c)`

### Distributiva

Multiplicamos o número de fora pelos termos de dentro.

`a(b + c) = ab + ac`

Exemplo:

`2(x + 5) = 2x + 10`

### Elemento neutro

Adição:

`a + 0 = a`

Multiplicação:

`a × 1 = a`

## 3.7 Equações do primeiro grau

Uma equação do primeiro grau possui uma incógnita elevada ao expoente 1.

Forma geral:

`ax + b = 0`

Onde:
- a e b são constantes.
- x é a incógnita.
- a é diferente de zero.

Exemplo:

`2x + 6 = 16`

Passo 1:

`2x = 16 - 6`

Passo 2:

`2x = 10`

Passo 3:

`x = 10 / 2`

Resultado:

`x = 5`

### Outro exemplo

`3x - 9 = 0`

`3x = 9`

`x = 3`

### Aplicação em programação

Imagine calcular o valor total de produtos:

`total = quantidade × preço`

Se o total e o preço forem conhecidos, podemos descobrir a quantidade:

`quantidade = total / preço`

## 3.8 Equações do segundo grau

Uma equação do segundo grau possui uma incógnita elevada ao quadrado.

Forma geral:

`ax² + bx + c = 0`

Com `a ≠ 0`.

### Fórmula de Bhaskara

Primeiro calculamos o discriminante:

`Δ = b² - 4ac`

Depois:

`x = (-b ± √Δ) / 2a`

Exemplo:

`x² - 5x + 6 = 0`

Identificando:

- a = 1
- b = -5
- c = 6

Calculando:

`Δ = (-5)² - 4 × 1 × 6`

`Δ = 25 - 24`

`Δ = 1`

Aplicando Bhaskara:

`x = (5 ± √1) / 2`

Primeira solução:

`x1 = (5 + 1) / 2 = 3`

Segunda solução:

`x2 = (5 - 1) / 2 = 2`

Resultado:

`x = 2 ou x = 3`

## 3.9 Inequações

Inequações representam desigualdades matemáticas.

Símbolos:

| Símbolo | Significado |
|---|---|
| > | Maior que |
| < | Menor que |
| ≥ | Maior ou igual |
| ≤ | Menor ou igual |
| ≠ | Diferente |

Exemplo:

`x + 5 > 10`

`x > 5`

Atenção: ao multiplicar ou dividir uma inequação por um número negativo, o sentido do sinal é invertido.

Exemplo:

`-2x > 6`

`x < -3`

### Aplicações em programação

```java
int idade = 21;

if (idade >= 18) {
    System.out.println("Maior de idade");
}
```

## 3.10 Sistemas de equações

Um sistema de equações possui duas ou mais equações que precisam ser satisfeitas simultaneamente.

Exemplo:

`x + y = 10`

`x - y = 2`

Somando as equações:

`2x = 12`

`x = 6`

Substituindo:

`6 + y = 10`

`y = 4`

Resultado:

`x = 6` e `y = 4`.

Aplicações:
- Resolução de problemas.
- Modelagem matemática.
- Computação científica.
- Álgebra linear.
- Otimização.

## 3.11 Produtos notáveis

São identidades algébricas utilizadas para simplificar expressões.

### Quadrado da soma

`(a + b)² = a² + 2ab + b²`

### Quadrado da diferença

`(a - b)² = a² - 2ab + b²`

### Produto da soma pela diferença

`(a + b)(a - b) = a² - b²`

Exemplo:

`(x + 3)²`

Resultado:

`x² + 6x + 9`

## 3.12 Fatoração

Fatorar significa transformar uma expressão em um produto de fatores.

Exemplo:

`x² + 5x`

Colocando o fator comum em evidência:

`x(x + 5)`

Outro exemplo:

`x² - 9`

Diferença de quadrados:

`(x + 3)(x - 3)`

## 3.13 Potências e propriedades algébricas

Regras importantes:

- `x² × x³ = x⁵`
- `x⁵ / x² = x³`, para x diferente de zero.
- `(x²)³ = x⁶`
- `(xy)² = x²y²`
- `x⁰ = 1`, para x diferente de zero.
- `x⁻² = 1/x²`, para x diferente de zero.

## 3.14 Logaritmos — introdução

O logaritmo é a operação inversa da potenciação.

Se:

`2³ = 8`

Então:

`log₂(8) = 3`

Elementos:
- Base: 2.
- Argumento: 8.
- Resultado: 3.

Propriedades:

- `log(a × b) = log(a) + log(b)`
- `log(a / b) = log(a) - log(b)`
- `log(aⁿ) = n × log(a)`

As condições para logaritmos reais são: base positiva e diferente de 1, e argumento positivo.

Aplicações:
- Complexidade de algoritmos.
- Escalas logarítmicas.
- Ciência de Dados.
- Teoria da informação.

---

# 4. FUNCTIONS AND GRAPHS — FUNÇÕES E GRÁFICOS

## 4.1 O que é uma função?

Uma função é uma relação matemática que associa cada elemento de um conjunto de entrada a exatamente um elemento de um conjunto de saída.

Geralmente representamos uma função por:

`f(x)`

Exemplo:

`f(x) = 2x + 3`

Se `x = 2`:

`f(2) = 2 × 2 + 3`

`f(2) = 7`

Entrada: 2.

Saída: 7.

### Aplicações em TI

- Transformação de dados.
- Cálculos automatizados.
- Processamento de informações.
- Algoritmos.
- Modelos matemáticos.
- Machine Learning.
- Gráficos e visualizações.

## 4.2 Domínio, contradomínio e imagem

### Domínio

É o conjunto de valores que podem ser utilizados como entrada.

### Contradomínio

É o conjunto de possíveis valores de saída definido para a função.

### Imagem

É o conjunto de valores que a função realmente produz.

Exemplo:

`f(x) = x²`

Se o domínio for `{ -2, -1, 0, 1, 2 }`, a imagem será:

`{0, 1, 4}`

## 4.3 Plano cartesiano

O plano cartesiano permite representar pontos e gráficos.

É formado por dois eixos:

- Eixo X: horizontal, chamado de abscissa.
- Eixo Y: vertical, chamado de ordenada.

Um ponto é representado por:

`(x, y)`

Exemplo:

`(3, 5)`

Significa:
- 3 unidades no eixo X.
- 5 unidades no eixo Y.

Os quatro quadrantes:

| Quadrante | Sinal de X | Sinal de Y |
|---|---|---|
| I | + | + |
| II | - | + |
| III | - | - |
| IV | + | - |

## 4.4 Função constante

Forma:

`f(x) = c`

Onde c é uma constante.

Exemplo:

`f(x) = 5`

Independentemente do valor de x, a saída será sempre 5.

O gráfico é uma linha horizontal.

## 4.5 Função linear

Na convenção matemática usual, uma função linear é da forma:

`f(x) = ax`

O gráfico passa pela origem.

Exemplo:

`f(x) = 2x`

| x | f(x) |
|---:|---:|
| 0 | 0 |
| 1 | 2 |
| 2 | 4 |
| 3 | 6 |

## 4.6 Função afim

Forma geral:

`f(x) = ax + b`

Onde:
- a é o coeficiente angular.
- b é o coeficiente linear.

Exemplo:

`f(x) = 2x + 3`

| x | f(x) |
|---:|---:|
| 0 | 3 |
| 1 | 5 |
| 2 | 7 |
| 3 | 9 |

O coeficiente angular indica a inclinação da reta.

O coeficiente linear indica onde a reta cruza o eixo Y.

### Crescimento e decrescimento

- Se `a > 0`, a função é crescente.
- Se `a < 0`, a função é decrescente.
- Se `a = 0`, a função é constante.

### Aplicação prática

Um serviço cobra R$ 20 de taxa fixa mais R$ 5 por unidade.

`f(x) = 5x + 20`

Para 4 unidades:

`f(4) = 5 × 4 + 20 = 40`

## 4.7 Função quadrática

Forma geral:

`f(x) = ax² + bx + c`

Com `a ≠ 0`.

Seu gráfico é uma parábola.

Exemplo:

`f(x) = x² - 4x + 3`

### Concavidade

- Se `a > 0`, a parábola tem concavidade para cima.
- Se `a < 0`, a parábola tem concavidade para baixo.

### Raízes

As raízes são os valores de x para os quais:

`f(x) = 0`

Podem ser calculadas utilizando Bhaskara.

### Vértice

O vértice representa o ponto de máximo ou mínimo da parábola.

Coordenadas:

`xv = -b / 2a`

`yv = -Δ / 4a`

Aplicações:
- Modelagem de trajetórias.
- Otimização.
- Problemas de máximo e mínimo.
- Física e computação gráfica.

## 4.8 Função exponencial

Uma função exponencial possui a variável no expoente.

Forma:

`f(x) = aˣ`

Condições:
- `a > 0`
- `a ≠ 1`

Exemplo:

`f(x) = 2ˣ`

| x | f(x) |
|---:|---:|
| 0 | 1 |
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

Aplicações:
- Crescimento populacional.
- Juros compostos.
- Crescimento de dados.
- Modelagem de processos.

## 4.9 Função logarítmica

É a inversa da função exponencial.

Forma:

`f(x) = logₐ(x)`

Condições:
- `a > 0`
- `a ≠ 1`
- `x > 0`

Exemplo:

`log₂(8) = 3`

Porque:

`2³ = 8`

### Aplicação em algoritmos

A complexidade logarítmica aparece em algoritmos eficientes, como a busca binária.

A cada etapa, a busca binária reduz aproximadamente pela metade o espaço de busca.

Sua complexidade é:

`O(log n)`

## 4.10 Funções compostas

Uma função composta utiliza o resultado de uma função como entrada de outra.

Notação:

`(f ∘ g)(x) = f(g(x))`

Exemplo:

`f(x) = 2x + 1`

`g(x) = x²`

Então:

`f(g(x)) = 2x² + 1`

## 4.11 Função inversa

A função inversa desfaz a operação de uma função original, quando existe.

Exemplo:

`f(x) = 2x + 4`

Substituímos `f(x)` por y:

`y = 2x + 4`

Trocamos x por y:

`x = 2y + 4`

Isolando y:

`y = (x - 4)/2`

Portanto:

`f⁻¹(x) = (x - 4)/2`

## 4.12 Interpretação de gráficos

É importante saber interpretar:

- Crescimento.
- Decrescimento.
- Pontos de máximo.
- Pontos de mínimo.
- Interseções.
- Raízes.
- Inclinação.
- Intervalos de valores.

Gráficos são utilizados para representar informações em sistemas, dashboards, relatórios e ferramentas de análise de dados.

---

# 5. NUMBER SYSTEMS — SISTEMAS NUMÉRICOS

## 5.1 O que são sistemas numéricos?

Sistemas numéricos são métodos utilizados para representar números por meio de símbolos e regras.

Os computadores utilizam principalmente o sistema binário, que possui apenas dois algarismos: 0 e 1.

Os principais sistemas estudados em computação são:

| Sistema | Base | Algarismos |
|---|---:|---|
| Decimal | 10 | 0–9 |
| Binário | 2 | 0–1 |
| Octal | 8 | 0–7 |
| Hexadecimal | 16 | 0–9 e A–F |

## 5.2 Sistema decimal

É o sistema utilizado no cotidiano.

Possui base 10.

Exemplo:

`352`

Representação por potências:

`3 × 10² + 5 × 10¹ + 2 × 10⁰`

`300 + 50 + 2 = 352`

## 5.3 Sistema binário

Possui base 2.

Utiliza apenas:

`0 e 1`

Cada dígito binário é chamado de bit.

Exemplo:

`1010₂`

Conversão para decimal:

`1 × 2³ + 0 × 2² + 1 × 2¹ + 0 × 2⁰`

`8 + 0 + 2 + 0 = 10`

Portanto:

`1010₂ = 10₁₀`

## 5.4 Conversão de decimal para binário

Utilizamos divisões sucessivas por 2 e anotamos os restos.

Exemplo: converter 13 para binário.

| Divisão | Quociente | Resto |
|---|---:|---:|
| 13 ÷ 2 | 6 | 1 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

Lendo os restos de baixo para cima:

`13₁₀ = 1101₂`

## 5.5 Sistema octal

Possui base 8.

Utiliza os algarismos:

`0, 1, 2, 3, 4, 5, 6, 7`

Exemplo:

`17₈`

Conversão para decimal:

`1 × 8¹ + 7 × 8⁰`

`8 + 7 = 15`

Portanto:

`17₈ = 15₁₀`

## 5.6 Sistema hexadecimal

Possui base 16.

Utiliza:

`0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F`

Correspondências:

| Decimal | Hexadecimal |
|---:|---|
| 10 | A |
| 11 | B |
| 12 | C |
| 13 | D |
| 14 | E |
| 15 | F |

Exemplo:

`2F₁₆`

Conversão para decimal:

`2 × 16¹ + 15 × 16⁰`

`32 + 15 = 47`

Portanto:

`2F₁₆ = 47₁₀`

### Aplicações do hexadecimal

- Códigos de cores HTML e CSS.
- Endereços de memória.
- Representação de bytes.
- Depuração de programas.
- Protocolos de rede.

Exemplo de cor:

`#FF0000`

Representa vermelho no modelo RGB.

## 5.7 Conversão entre binário e hexadecimal

Cada dígito hexadecimal corresponde a quatro bits.

| Binário | Hexadecimal |
|---|---|
| 0000 | 0 |
| 0001 | 1 |
| 0010 | 2 |
| 0011 | 3 |
| 0100 | 4 |
| 0101 | 5 |
| 0110 | 6 |
| 0111 | 7 |
| 1000 | 8 |
| 1001 | 9 |
| 1010 | A |
| 1011 | B |
| 1100 | C |
| 1101 | D |
| 1110 | E |
| 1111 | F |

Exemplo:

`1111 1010₂`

Separando em grupos:

`1111 = F`

`1010 = A`

Resultado:

`11111010₂ = FA₁₆`

## 5.8 Conversão entre binário e octal

Cada dígito octal corresponde a três bits.

Exemplo:

`110101₂`

Separando em grupos de três:

`110 101`

Conversões:

`110₂ = 6`

`101₂ = 5`

Resultado:

`110101₂ = 65₈`

## 5.9 Operações binárias

### Adição binária

Regras:

| Operação | Resultado |
|---|---|
| 0 + 0 | 0 |
| 0 + 1 | 1 |
| 1 + 0 | 1 |
| 1 + 1 | 10 |

Exemplo:

```text
  101
+ 011
-----
 1000
```

### Subtração binária

Regras básicas:

| Operação | Resultado |
|---|---|
| 0 - 0 | 0 |
| 1 - 0 | 1 |
| 1 - 1 | 0 |

Na operação `0 - 1`, precisamos realizar um empréstimo da posição seguinte.

### Multiplicação binária

Regras:

- `0 × 0 = 0`
- `0 × 1 = 0`
- `1 × 0 = 0`
- `1 × 1 = 1`

## 5.10 Bits e bytes

O bit é a menor unidade de informação digital.

Um bit pode assumir dois valores:

`0 ou 1`

Um byte possui 8 bits.

Exemplos:

| Unidade | Equivalência |
|---|---|
| 1 bit | Um dígito binário |
| 1 byte | 8 bits |
| 1 KB | 1.000 bytes (SI) |
| 1 MB | 1.000 KB (SI) |
| 1 GB | 1.000 MB (SI) |
| 1 TB | 1.000 GB (SI) |

Observação: em contextos de memória e computação também aparecem unidades binárias, como KiB, MiB e GiB. Por exemplo, 1 KiB = 1.024 bytes.

## 5.11 Representação de números negativos

Computadores podem representar números inteiros com sinal utilizando diferentes convenções.

Uma das mais utilizadas é o complemento de dois.

Exemplo com 8 bits:

`+5 = 00000101`

Para representar -5:

1. Inverter os bits: `11111010`.
2. Somar 1: `11111011`.

Portanto:

`-5 = 11111011`

em complemento de dois com 8 bits.

## 5.12 Overflow

Overflow ocorre quando o resultado de uma operação ultrapassa a capacidade de representação de um tipo numérico.

Exemplo conceitual:

Se um tipo inteiro possui um limite máximo e uma operação ultrapassa esse limite, o resultado pode não ser o esperado.

Em Java, os tipos inteiros possuem tamanhos e intervalos definidos.

Exemplo:

```java
int numero = Integer.MAX_VALUE;

System.out.println(numero);
System.out.println(numero + 1);
```

O segundo resultado sofre overflow e não representa um inteiro maior que o limite do tipo `int`.

---

# 6. APLICAÇÕES PRÁTICAS NA TECNOLOGIA DA INFORMAÇÃO

## 6.1 Arithmetic na programação

```java
public class Operacoes {
    public static void main(String[] args) {
        int a = 20;
        int b = 5;

        System.out.println(a + b);
        System.out.println(a - b);
        System.out.println(a * b);
        System.out.println(a / b);
        System.out.println(a % b);
    }
}
```

## 6.2 Algebra na programação

```java
public class Equacao {
    public static void main(String[] args) {
        int x = 10;
        int resultado = 2 * x + 5;

        System.out.println(resultado);
    }
}
```

## 6.3 Functions na programação

Uma função matemática pode ser implementada como um método.

```java
public class Funcoes {
    static int calcular(int x) {
        return 2 * x + 3;
    }

    public static void main(String[] args) {
        System.out.println(calcular(5));
    }
}
```

## 6.4 Number Systems na programação

Java oferece métodos para converter números entre bases.

```java
public class Bases {
    public static void main(String[] args) {
        int numero = 10;

        System.out.println(Integer.toBinaryString(numero));
        System.out.println(Integer.toOctalString(numero));
        System.out.println(Integer.toHexString(numero));
    }
}
```

Resultado:

```text
1010
12
a
```

---

# 7. EXERCÍCIOS — AVALIAÇÃO DO MÓDULO

Resolva os exercícios antes de consultar as respostas.

## 7.1 Arithmetic

1. Calcule: `25 + 37`.
2. Calcule: `100 - 48`.
3. Calcule: `12 × 8`.
4. Calcule: `144 ÷ 12`.
5. Qual é o resto de `17 ÷ 5`?
6. Calcule: `2³ + 4`.
7. Resolva: `10 + 6 × 2`.
8. Qual é a raiz quadrada de 81?
9. Calcule o MDC de 18 e 24.
10. Calcule o MMC de 4 e 6.
11. Quanto é 20% de 350?
12. Um produto custa R$ 200 e recebe desconto de 15%. Qual é o preço final?

## 7.2 Algebra

13. Resolva: `x + 5 = 15`.
14. Resolva: `2x = 20`.
15. Resolva: `3x + 6 = 18`.
16. Simplifique: `3x + 5x - 2x`.
17. Desenvolva: `2(x + 5)`.
18. Resolva: `x² - 5x + 6 = 0`.
19. Resolva: `x + 3 > 10`.
20. Resolva o sistema: `x + y = 10` e `x - y = 2`.
21. Fatore: `x² - 9`.
22. Desenvolva: `(x + 2)²`.

## 7.3 Functions and Graphs

23. Se `f(x) = 2x + 3`, quanto vale `f(4)`?
24. Se `f(x) = x²`, quanto vale `f(5)`?
25. Qual é o coeficiente angular de `f(x) = 3x + 7`?
26. A função `f(x) = -2x + 5` é crescente ou decrescente?
27. Quais são as raízes de `f(x) = x² - 4`?
28. Calcule `log₂(16)`.
29. Se `f(x) = 2x` e `g(x) = x + 3`, determine `f(g(2))`.

## 7.4 Number Systems

30. Converta `10` decimal para binário.
31. Converta `1010` binário para decimal.
32. Converta `15` decimal para hexadecimal.
33. Converta `2F` hexadecimal para decimal.
34. Converta `110101` binário para octal.
35. Quantos bits existem em 4 bytes?
36. Qual é o valor decimal de `1111` em binário?

---

# 8. GABARITO

<details>
<summary>Mostrar respostas — Arithmetic</summary>

1. 62
2. 52
3. 96
4. 12
5. 2
6. 12
7. 22
8. 9
9. 6
10. 12
11. 70
12. R$ 170

</details>

<details>
<summary>Mostrar respostas — Algebra</summary>

13. x = 10
14. x = 10
15. x = 4
16. 6x
17. 2x + 10
18. x = 2 ou x = 3
19. x > 7
20. x = 6 e y = 4
21. (x + 3)(x - 3)
22. x² + 4x + 4

</details>

<details>
<summary>Mostrar respostas — Functions and Graphs</summary>

23. 11
24. 25
25. 3
26. Decrescente
27. x = -2 e x = 2
28. 4
29. 10

</details>

<details>
<summary>Mostrar respostas — Number Systems</summary>

30. 1010₂
31. 10₁₀
32. F₁₆
33. 47₁₀
34. 65₈
35. 32 bits
36. 15₁₀

</details>

---

# 9. PROJETOS PRÁTICOS EM JAVA

Depois de estudar a teoria, implemente os seguintes projetos.

## Projeto 1 — Calculadora básica

Objetivo:
Criar uma calculadora que execute as quatro operações.

Requisitos:
- Receber dois números.
- Somar.
- Subtrair.
- Multiplicar.
- Dividir.
- Calcular o resto.
- Tratar divisão por zero.

## Projeto 2 — Calculadora de porcentagem

Objetivo:
Criar um programa que calcule descontos e aumentos.

Requisitos:
- Receber o preço.
- Receber a porcentagem.
- Calcular o desconto.
- Calcular o preço final.
- Calcular aumento percentual.

## Projeto 3 — Resolvedor de equação

Objetivo:
Criar um programa para resolver equações do primeiro grau.

Exemplo:

`2x + 6 = 16`

Resultado:

`x = 5`

## Projeto 4 — Gerador de tabuada

Objetivo:
Receber um número e gerar sua tabuada de 1 até 10.

## Projeto 5 — Conversor de sistemas numéricos

Objetivo:
Criar um programa para converter números entre:

- Decimal.
- Binário.
- Octal.
- Hexadecimal.

## Projeto 6 — Calculadora de funções

Objetivo:
Implementar funções matemáticas simples.

Exemplos:
- Função linear.
- Função afim.
- Função quadrática.

---

# 10. CHECKLIST DE DOMÍNIO

## Arithmetic

- [ ] Entender os conjuntos numéricos.
- [ ] Dominar as quatro operações.
- [ ] Entender divisão inteira e módulo.
- [ ] Resolver expressões numéricas.
- [ ] Trabalhar com frações e decimais.
- [ ] Calcular potências e raízes.
- [ ] Entender números primos.
- [ ] Calcular MDC e MMC.
- [ ] Resolver problemas de razão e proporção.
- [ ] Calcular porcentagens.

## Algebra

- [ ] Entender variáveis e constantes.
- [ ] Identificar incógnitas.
- [ ] Criar e interpretar expressões algébricas.
- [ ] Simplificar expressões.
- [ ] Aplicar propriedades algébricas.
- [ ] Resolver equações do primeiro grau.
- [ ] Resolver equações do segundo grau.
- [ ] Resolver inequações.
- [ ] Resolver sistemas de equações.
- [ ] Aplicar produtos notáveis e fatoração.
- [ ] Compreender os fundamentos de logaritmos.

## Functions and Graphs

- [ ] Entender o conceito de função.
- [ ] Identificar domínio, contradomínio e imagem.
- [ ] Interpretar o plano cartesiano.
- [ ] Compreender funções constantes.
- [ ] Compreender funções lineares.
- [ ] Compreender funções afins.
- [ ] Compreender funções quadráticas.
- [ ] Compreender funções exponenciais.
- [ ] Compreender funções logarítmicas.
- [ ] Resolver funções compostas.
- [ ] Entender funções inversas.
- [ ] Interpretar gráficos.

## Number Systems

- [ ] Entender o sistema decimal.
- [ ] Entender o sistema binário.
- [ ] Converter decimal para binário.
- [ ] Converter binário para decimal.
- [ ] Entender o sistema octal.
- [ ] Entender o sistema hexadecimal.
- [ ] Converter números entre bases.
- [ ] Realizar operações binárias.
- [ ] Entender bits e bytes.
- [ ] Compreender complemento de dois.
- [ ] Entender overflow.

## Programação

- [ ] Implementar operações aritméticas em Java.
- [ ] Utilizar operadores matemáticos.
- [ ] Trabalhar com variáveis numéricas.
- [ ] Criar métodos para funções matemáticas.
- [ ] Implementar cálculos de porcentagem.
- [ ] Criar uma calculadora.
- [ ] Criar um conversor de bases numéricas.

---

# 11. ORDEM RECOMENDADA DE ESTUDO

| Etapa | Conteúdo | Prioridade |
|---|---|---|
| 1 | Arithmetic | Essencial |
| 2 | Algebra Basics | Essencial |
| 3 | Functions and Graphs | Essencial |
| 4 | Number Systems | Essencial |
| 5 | Exercícios matemáticos | Essencial |
| 6 | Projetos em Java | Essencial |

### Sugestão de cronograma

| Semana | Estudo |
|---|---|
| Semana 1 | Arithmetic |
| Semana 2 | Algebra |
| Semana 3 | Functions and Graphs |
| Semana 4 | Number Systems + projetos |
| Semana 5 | Revisão e avaliação |

Ajuste o ritmo conforme sua dificuldade. Não avance apenas porque terminou de ler: avance quando conseguir resolver problemas sem depender constantemente dos exemplos.

---

# 12. RECURSOS PARA APRENDIZADO

## Plataformas gratuitas

- [Khan Academy](https://www.khanacademy.org/) — Aritmética, álgebra, funções e matemática.
- [Professor Ferretto](https://www.youtube.com/@professorferretto) — Aulas de matemática em português.
- [Matemática Rio](https://www.youtube.com/@matematicario) — Fundamentos e resolução de exercícios.
- [GeoGebra](https://www.geogebra.org/) — Visualização de funções e gráficos.
- [Wolfram Alpha](https://www.wolframalpha.com/) — Verificação e exploração de cálculos.
- [Exercism](https://exercism.org/) — Prática de programação.

## Ferramentas de programação

- Java.
- IntelliJ IDEA.
- Visual Studio Code.
- JShell.
- Git e GitHub.

---

# 13. PRÓXIMOS MÓDULOS DO ROADMAP

Após concluir Basic Mathematics, avance para:

1. **0.2 — Probability and Statistics**
   - Descriptive Statistics
   - Probability Fundamentals
   - Probability Distributions
   - Statistical Inference
   - Correlation and Regression

2. **0.3 — Linear Algebra**
   - Vectors
   - Matrices
   - Systems of Linear Equations
   - Vector Spaces and Transformations
   - Eigenvalues and Eigenvectors
   - Matrix Decompositions

3. **0.4 — Discrete Mathematics**
   - Sets
   - Mathematical Logic
   - Relations and Functions
   - Graph Theory
   - Combinatorics
   - Number Theory
   - Mathematical Proofs and Induction

4. **0.5 — Mathematics for Algorithms**
   - Mathematical Reasoning
   - Algorithmic Complexity
   - Asymptotic Notation
   - Recurrence Relations
   - Graph-Based Algorithms

5. **0.6 — Mathematics for Artificial Intelligence**
   - Optimization
   - Dimensionality Reduction
   - Mathematical Foundations of Machine Learning
   - Gradient Descent and Backpropagation
   - Information Theory
   - Bayesian Methods

---

# CONCLUSÃO

Basic Mathematics é a base para compreender assuntos mais avançados da computação.

O objetivo não é apenas memorizar fórmulas, mas desenvolver raciocínio lógico, capacidade de resolver problemas e habilidade para transformar conceitos matemáticos em algoritmos.

**Regra de estudo:**

1. Entender a teoria.
2. Resolver exemplos.
3. Fazer exercícios sem consultar respostas.
4. Implementar o conceito em Java.
5. Revisar os erros.
6. Avançar somente após dominar os fundamentos.

**Meta final:** conseguir utilizar aritmética, álgebra, funções, gráficos e sistemas numéricos para resolver problemas reais de programação e compreender os próximos módulos da formação matemática em TI.

*Fim do módulo 0.1 — Basic Mathematics.*