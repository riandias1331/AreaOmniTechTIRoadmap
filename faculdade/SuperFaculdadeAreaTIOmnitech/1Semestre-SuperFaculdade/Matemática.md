## 1º Semestre – Superfaculdade AreaTIOmnitech: Matemática, Lógica e Dados – AreaTI

## 🔢 1. Representação de Dados e Bases Numéricas

### Unidades de Medida
* **Bit:** Unidade fundamental (0 ou 1).
* **Byte:** Conjunto de 8 bits.
    * *Conversão:* 256 Bytes × 8 = 2048 bits.
* **Prefixos de Potência (Base 2):**
    * $2^{10} = 1\text{ KiB}$ (Kilo)
    * $2^{20} = 1\text{ MiB}$ (Mega)
    * $2^{30} = 1\text{ GiB}$ (Giga)
    * $2^{40} = 1\text{ TiB}$ (Tera)

### Sistemas de Numeração
| Base | Nome | Dígitos |
| :--- | :--- | :--- |
| **2** | Binário | 0, 1 |
| **8** | Octal | 0 a 7 |
| **10** | Decimal | 0 a 9 |
| **16** | Hexadecimal | 0-9 + A-F (A=10, F=15) |

### Operações e Conversões
* **Soma Binária:** $1 + 1 = 10_2$ (escreve 0, "vai um").
* **Subtração Binária:** $0 - 1 = 1$ (pede emprestado, vira $2 - 1$).
* **Decimal para Binário:** Divisões sucessivas por 2 (leitura dos restos de baixo para cima).
* **Binário para Hexa:** Agrupar em blocos de 4 bits e converter cada bloco.

---

## 🔌 2. Lógica Digital e Portas Lógicas

As portas lógicas são a base dos circuitos do computador.



* **AND ($\cdot$):** Verdadeiro apenas se **todos** forem verdadeiros.
* **OR ($+$):** Verdadeiro se **pelo menos um** for verdadeiro.
* **NOT ($\neg$):** Inverte o valor (entra 1, sai 0).
* **XOR ($\oplus$):** Verdadeiro se as entradas forem **diferentes** (ímpar).
* **Leis de De Morgan:**
    1. $\neg(A \land B) \iff \neg A \lor \neg B$
    2. $\neg(A \lor B) \iff \neg A \land \neg B$

---

## 📐 3. Álgebra Linear (Vetores e Matrizes)

### Vetores
Conjunto ordenado de números representando direção e magnitude.
* **Soma:** $(x_1, y_1) + (x_2, y_2) = (x_1+x_2, y_1+y_2)$.
* **Escalar:** $k \cdot (x, y) = (kx, ky)$.

### Matrizes e Determinantes
Tabela de números organizada em linhas e colunas.
* **Determinante $2 \times 2$:** $$\det \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$

---

## 📋 4. Teoria dos Conjuntos

### Representações
* **Explícita:** $A = \{1, 2, 3\}$.
* **Implícita:** $A = \{x \in \mathbb{Z} \mid -3 < x < 3\}$.

### Operações de Conjunto vs SQL
| Operação | Símbolo | Equivalente SQL |
| :--- | :--- | :--- |
| **União** | $A \cup B$ | `UNION` |
| **Interseção** | $A \cap B$ | `INTERSECT` |
| **Diferença** | $A - B$ | `EXCEPT` |



---

## 📈 5. Cálculo (I e II)

### Derivadas (Taxa de Variação)
* Regra da Potência: $f(x) = x^n \implies f'(x) = nx^{n-1}$.
* Exemplo: $\frac{d}{dx}(3x^2) = 6x$.

### Integrais (Área sob a Curva)
* Integral Definida: $\int x^n dx = \frac{x^{n+1}}{n+1} + C$.
* Integral Dupla: Usada para calcular volumes e áreas em regiões do plano ($\iint f(x,y) dA$).

### Gradiente e Parciais
* **Derivada Parcial:** Deriva em relação a $x$ mantendo $y$ como constante.
* **Gradiente ($\nabla f$):** Vetor que aponta para a direção de maior crescimento da função.

---

## 🧮 6. Matemática Discreta e Contagem

### Princípios de Contagem
* **Princípio da Multiplicação:** Se A tem $m$ formas e B tem $n$, juntos têm $m \times n$.
* **Permutação:** Organização de itens onde a ordem importa.
* **Princípio da Casa dos Pombos:** Se você tem 10 pombos e 9 casas, pelo menos uma casa terá 2 pombos.

### Lógica Proposicional
* **Proposição:** Sentença que admite apenas V ou F.
* **Tabela Verdade:** Ferramenta para testar validade de argumentos.
    * *Identidade:* $A$ é sempre $A$.
    * *Não Contradição:* $\neg(A \land \neg A)$.
    * *Terceiro Excluído:* $A \lor \neg A$ (ou é V ou é F, não há terceira opção).

---

## 🗃️ 7. Padrões de Texto
* **ASCII:** 7 bits (128 caracteres), focado em inglês.
* **Unicode:** 16 bits ou mais, padrão global para todos os idiomas e emojis.






###
Representação de Dados e Bases Numéricas

Bit = principal unidade para representar informaçoes no pc 
8 bits = 1byte 
-Quantos bits equivalem a 256 bytes? R. 256x8 = 2048 
-Quantos bytes equivalem a 2048 bits? R. 2048/8 = 
 
2¹°  = 1k
2²⁰ = 1m
2³² = 1g
2⁴⁰ = 1t

Bases:
Binário (Base 2): Usada por computadores (dígitos 0 e 1).
Octal (Base 8): Usa dígitos de 0 a 7.
Decimal (Base 10): Sistema usual para humanos, com dígitos de 0 a 9.
Hexadecimal (Base 16): Com dígitos de 0 a 9 e letras A-F (A = 10 até F = 15).
Conversões de Base:		
Base 2 (Binário), Base 8 (Octal), Base 10 (Decimal) e Base 16 (Hexadecimal)
Exemplos de conversões e operações:
operação de bases 
Base 2 -> 
Soma em Base 2: 1 + 1 = 10 (0 e vai 1).
	1 + 1 é igual a 0 e sobi 1 
       0 – 1 = pega emprestado, e fica 2 – 1 = 1 


Base 8 ->  
Base 10 ->  
	Passou de 1 dígito(9), vai 1 
      Pega emprestado e fica 10 


Base 16 ->  
	Exemplo: a + b = 21 (21 - 16) e vai 1 



Base 10 para Base 2: Dividir por 2 e pegar restos (de trás para frente).
Base 8 para Base 10: Multiplicar cada dígito pela potência de 8 correspondente.
Base 10 para Base 16: Converter para binário, agrupar em blocos de 4 bits e substituir cada bloco pelo dígito hexadecimal.
Base 2 -> 
 
Base 8 ->  
8 to 2 = divide por 2 e pega os restos; pega os restos de baixo para cima 
8 to 10 = multiplique cada dígito do número octal pela potência de  8 correspondente à sua posição e some os resultados. 
8 to 16 = primeiro converta o número octal para decimal ou binario e, em seguida, converta o número decimal para hexadecimal. 
 
Base 10 ->  
10 to 2 = divide por 2, pega os restos, de trás para frente 
10 to 8 = divide por 8, pega os restos, de trás para frente 
10 to 16 =converta para binario divide, pega os restos separa 4 em 4 numeros e eleva (2 elevado a 1 até o 4) pega os ligados(1) e soma 




Prefixos de Unidade
2¹⁰ = 1K, 2²⁰ = 1M, 2³⁰ = 1G, 2⁴⁰ = 1T (representam potências de 2 em bytes).
ASCII e Unicode:
ASCII: Padrão de 7 bits, ideal para inglês.
Unicode: Padrão internacional de 16 bits.

Lógica Digital
Portas Lógicas:
Or(+) =  so e false se todos forem false
And(.) = so e true se os 2 forem true
Not= entra true sai false // vice e versa
Nor = or negado//só é falso se todos forem true
Nand = and negado
Xor exclusive or // true se um dos valores de entrada for ímpar
Xnor = true se todos forem iguais


Exemplo de Circuito Lógico:
Saída = (A AND B) OR C
saída = (a.b) + c
saída = x+ y(negado)z


Teoria de Morgan:  ….


//
Álgebra Linear
Conceitos Principais

Vetor → conjunto ordenado de números (ex.: posição, velocidade).
Ex: v = (2, 3)

Operações com vetores

Soma: (2,3)+(1,4)=(3,7)

Multiplicação por escalar: 2*(2,3)=(4,6)

Matriz → tabela de números.
Ex:

A = [1 2]
    [3 4]


Operações

Soma: elemento a elemento.

Multiplicação escalar: cada elemento × número.

Multiplicação de matrizes: linha × coluna.

Determinante (2x2):

|a b| = ad - bc
|c d|


Sistema linear: resolver equações usando matrizes.

📝 Exercícios:

Some os vetores v1=(1,2) e v2=(3,4).

Calcule 2 * (4, -1).

Determinante de

|2 3|
|1 4|


✅ Respostas:

(4,6)

(8, -2)

2*4 - 3*1 = 8-3=5





//
Matemática Discreta
🔹 Matemática Discreta
Conceitos Principais

Lógica proposicional

Proposição: frase que pode ser V/F.

Operadores:

¬ (negação) → não

∧ (conjunção) → e

∨ (disjunção) → ou

→ (implicação) → se... então

Tabelas verdade

Ex: p ∧ q só é verdadeiro se os dois forem verdadeiros.

Conjuntos

A = {1,2,3}, B = {3,4,5}

União: A ∪ B = {1,2,3,4,5}

Interseção: A ∩ B = {3}

Diferença: A - B = {1,2}

Relações e funções

Relação = ligação entre elementos.

Função = cada entrada tem uma saída.

Grafos

Conjunto de vértices e arestas.

Ex: redes sociais (nós = pessoas, arestas = amizades).

📝 Exercícios:

Se p=V e q=F, calcule p ∧ q.

A={1,2,3}, B={2,3,4}. Ache A ∪ B, A ∩ B, A - B.

Em um grafo com 3 vértices conectados entre si, quantas arestas existem?

✅ Respostas:

F (porque precisa dos dois verdadeiros).

A ∪ B = {1,2,3,4}

A ∩ B = {2,3}

A - B = {1}

3 (grafo completo de 3 vértices = triângulo).





//
Aula – Cálculo 1 e 2
🔹 Cálculo 1 – Limites, Derivadas e Integrais
Conceitos principais

Limite: valor que a função se aproxima quando x tende a algo.

Ex: lim (x→0) (sin x)/x = 1

Derivada: taxa de variação, inclinação da curva.

f(x)=x² → f’(x)=2x

Regras de derivada

Constante → 0

x^n → n·x^(n-1)

(f+g)’ = f’+g’

(f·g)’ = f’g + fg’

Integral: área sob a curva.

∫ x^n dx = (x^(n+1))/(n+1) + C

∫ cos(x) dx = sin(x) + C

📝 Exercícios:

d/dx (3x²)

d/dx (x³ + 2x)

∫ (2x) dx

∫ (cos x) dx

✅ Respostas:

6x

3x² + 2

x² + C

sin x + C

🔹 Cálculo 2 – Integrais múltiplas, séries e vetores
Conceitos principais

Integral dupla: área/volume em regiões do plano.

∫∫ f(x,y) dA

Integral tripla: volume em 3D.

∭ f(x,y,z) dV

Séries: soma infinita.

Série geométrica: ∑ ar^n = a/(1-r) (se |r|<1)

Derivadas parciais: derivar em relação a uma variável mantendo as outras fixas.

f(x,y)=x²y → ∂f/∂x=2xy , ∂f/∂y=x²

Gradiente: vetor de derivadas parciais.

∇f = (∂f/∂x, ∂f/∂y)

📝 Exercícios:

f(x,y)=x²+y². Ache ∂f/∂x e ∂f/∂y.

Série geométrica com a=1, r=1/2. Calcule soma infinita.

Resolva ∫∫ (x+y) dA na região 0≤x≤1, 0≤y≤1.

✅ Respostas:

∂f/∂x=2x , ∂f/∂y=2y

1/(1-1/2)=2

∫0→1 ∫0→1 (x+y) dy dx = 1


//

//////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////////////////////////////////

///
//


Matemática e lógica

tema: teoria do conjuntos


explicitamente
implicitamente


{ x1 x é inteiro e -3<x>3}


reta real: intervalos

infinito —------------------------------------------------------------------------------> infinito 
             -7 -6 -5 -4………………..


simbolo de permanencia

quando um objeto x é um dos  elementos conjuntos p, dizemos que x pertence a p e usamos o simbolo de permanencia representada pela letra grega: “e”

assim X e P, assinale v ou f:
12 e { 4; 5;10;12;18;} 
5….

conjuntos numericos
naturais
inteiros
racionais
reais

tipos conjuntos
conjunto vazio
conjunto universal
subconjunto
conjuntos finitos e infinitos

operaçao conjuntos: A={1;2;3, B={ 3;4;5;
UniaoT: todos os elementos -> AUB = { 1;2;3;4;5}
interseçao: Contem…
diferença
complemento
produto carteriano


comutatividade: aub = bua
associatividade
sitributividade

lei de morgan


diagrama de vem


sql = joins, intersect, except. 
Exemplo: union combina tabelas (resultados), intersect encontra registros comuns entre tabelas

cardinalidade

poder dos conjuntos

conjuntos arbitrarios


considere x = { x e z | 2x - 4 . 3} e Y = { x e z | 3 x -5 < II }
Qual é a interseçao, uniao e diferença


sitema relaçoes equaçoes

Soma dos intervalos ]-2;  5] com o intervalo [1; 7[. Qual conjunto obtemos?


quantos elementospossui o conjunto (A - B) U (B - A)


principios de contagem
p. casa dos pombos

6 algarismos p . de 1/7

p. adiçao
p.multiplicaçao
p.permutaçao


agrupaçao simples
quantas senhas de 6 algarismos 
quantas filas de 3 pessoas podemos formar, a partir de um conjunto de 10
em um saco de 50 bolas: 20 azuis, 3 30 verdes. Qual e o menor numero de bolas devemos retirar do saco para garantir que retiramos pelo menos 2 bolas azuis?


Faz exercicios assim: dado o conjunto A = {....}.....

senhas de algoritmos diferentes podem ser formados com no minimo 4 e no maximo 6 digitos de 0 a 9?


um intervalo e um subconjunto dos numeros reais

XER e x < 6 = x pode ser melhor que 6, mas nunca igual a 6




plano cartesiano 


Tema Cálculo

aristoles

propoiçoes
proposiçoes simples e compostas

valor logico de uma proposiçao
principio: do 3 terceiro excluido, nao contradiçao, indentidade, indentidade

conjugaçao
disjunçao
condicional
bicondicional
negaçao
nor

exercicios  e respostas

tabela verdade


Calculo de predicatos

Matemática e Lógica: Teoria dos Conjuntos + cálculo + Álgebra Linear

1. Teoria dos Conjuntos
1.1 Representação de Conjuntos
✅ Explícita:
 Quando listamos todos os elementos do conjunto.
 Exemplo: A = {1, 2, 3, 4}
✅ Implícita:
 Quando usamos uma propriedade para definir os elementos.
 Exemplo: A = {x | x é inteiro e -3 < x < 3} → A = {-2, -1, 0, 1, 2}

1.2 Conjuntos e Intervalos na Reta Real
📏 Intervalos:
 Representam subconjuntos dos números reais:
Aberto: (a, b) → não inclui a e b


Fechado: [a, b] → inclui a e b


Semiaberto: [a, b) ou (a, b]


Reta Real:
diff
CopyEdit
-∞ -----------------------------> ∞
  -7 -6 -5 -4 ... 0 ... 4 5 6 7


1.3 Símbolo de Pertença
x ∈ P: "x pertence ao conjunto P"


x ∉ P: "x não pertence ao conjunto P"


✅ Exemplo:
 12 ∈ {4, 5, 10, 12, 18} → V
 5 ∈ {4, 5, 10, 12, 18} → V

1.4 Conjuntos Numéricos
Naturais (ℕ): {0, 1, 2, 3, ...}


Inteiros (ℤ): {..., -2, -1, 0, 1, 2, ...}


Racionais (ℚ): frações p/q com p, q ∈ ℤ e q ≠ 0


Reais (ℝ): todos os números na reta real



1.5 Tipos de Conjuntos
Conjunto Vazio (∅): não possui elementos


Conjunto Universal: depende do contexto, inclui todos os elementos considerados


Subconjunto: A ⊆ B → todo elemento de A pertence a B


Finitos: número finito de elementos


Infinitos: número infinito de elementos



1.6 Operações entre Conjuntos
Dados A = {1, 2, 3} e B = {3, 4, 5}:
União (A ∪ B): todos os elementos → {1, 2, 3, 4, 5}


Interseção (A ∩ B): elementos comuns → {3}


Diferença (A - B): elementos em A que não estão em B → {1, 2}


Complemento: elementos que não pertencem ao conjunto, dependendo do universal


Produto Cartesiano (A × B): pares ordenados → {(1,3), (1,4), ...}



1.7 Propriedades das Operações
Comutatividade: A ∪ B = B ∪ A


Associatividade: (A ∪ B) ∪ C = A ∪ (B ∪ C)


Distributividade: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)


✅ Leis de De Morgan:
 ¬(A ∪ B) = ¬A ∩ ¬B
 ¬(A ∩ B) = ¬A ∪ ¬B

1.8 Diagramas de Venn
Representam visualmente as relações entre conjuntos.


Muito usados para ilustrar uniões, interseções e diferenças.



1.9 Relação com SQL
UNION: união de resultados


INTERSECT: interseção


EXCEPT: diferença



1.10 Conceitos Importantes
Cardinalidade: número de elementos de um conjunto |A|


Poder do conjunto: quantidade de subconjuntos → 2^|A|


Conjuntos arbitrários: qualquer conjunto definido por uma propriedade.



1.11 Exercício Prático:
Seja:
 X = {x ∈ ℤ | 2x - 4 > 3} → x > 3.5 → x = {4, 5, 6, ...}
 Y = {x ∈ ℤ | 3x - 5 < 11} → 3x < 16 → x < 5.33 → x = {..., 4, 3, 2, 1, 0, -1,...}
✅ Interseção (X ∩ Y): {4}
 ✅ União (X ∪ Y): todos os inteiros
 ✅ Diferença (X - Y): {5, 6, 7, ...}

1.12 Relações e Equações
Exemplo:
 Soma dos intervalos ]-2; 5] e [1;7[ → união: ]-2;7[

Exemplo:
 Quantos elementos tem (A - B) ∪ (B - A)? → Depende da definição dos conjuntos.

1.13 Princípios de Contagem
Princípio da Casa dos Pombos: se há mais objetos que "casas", pelo menos uma casa terá mais de um objeto.


Princípio da Adição: se há m formas de fazer A e n formas de fazer B → m + n maneiras.


Princípio da Multiplicação: se há m formas de fazer A e n formas de fazer B → m × n maneiras.



Exemplos:
Permutação:
 Quantas filas de 3 pessoas a partir de 10? → P(10,3) = 10 × 9 × 8 = 720


Agrupação:
 Quantas senhas de 6 algarismos? → 10^6 = 1.000.000


Garantia:
 50 bolas (20 azuis, 30 verdes).
 Para garantir 2 azuis → pode sair todas verdes antes: então 30 + 2 = 32 retiradas.



Exemplo de exercício:
 Quantas senhas diferentes podem ser formadas com no mínimo 4 e no máximo 6 dígitos de 0 a 9?
 4 dígitos → 10^4 = 10.000
 5 dígitos → 10^5 = 100.000
 6 dígitos → 10^6 = 1.000.000
 Total: 1.110.000 senhas possíveis.

2. Plano Cartesiano
Sistema de eixos (x, y) para representar pontos no plano.


Exemplo: ponto P(3,2) → abscissa 3, ordenada 2.



3. Cálculo e Lógica
3.1 Proposições
Proposição: afirmação que pode ser verdadeira ou falsa.


Simples: não pode ser dividida.


Composta: combina proposições com conectivos.



3.2 Valores Lógicos
Princípios:


Identidade


Não contradição


Terceiro excluído



3.3 Conectivos Lógicos
Conjunção (∧): "e" → verdadeira só se ambas forem verdadeiras


Disjunção (∨): "ou" → verdadeira se ao menos uma for


Condicional (→): "se... então..."


Bicondicional (↔): "se e somente se"


Negação (¬): inverte o valor lógico


NOR: negação da disjunção



3.4 Tabela Verdade
Fundamental para analisar proposições compostas.
 Exemplo:
P
Q
P ∧ Q
V
V
V
V
F
F
F
V
F
F
F
F


3.5 Cálculo de Predicados
Introduz quantificadores:


Universal (∀): "para todo"


Existencial (∃): "existe"



4. Álgebra Linear
4.1 Conceitos Fundamentais
Vetores: objetos com magnitude e direção.


Matrizes: tabelas numéricas organizadas em linhas e colunas.


Determinante: número associado a uma matriz quadrada, usado para verificar invertibilidade.


Matriz Inversa: matriz que, multiplicada pela original, resulta na identidade.



4.2 Sistemas Lineares
Representados por equações.


Resolvidos por:


Substituição


Eliminação de Gauss


Matrizes (Ax = b → x = A⁻¹b, se A for invertível)



4.3 Espaços Vetoriais
Conjuntos de vetores com operações de:


Adição vetorial


Multiplicação por escalar


Exemplo: ℝ² → todos os pares (x, y) com x, y ∈ ℝ

4.4 Bases e Dimensão
Base: conjunto de vetores linearmente independentes que geram o espaço.


Dimensão: número de vetores na base.



4.5 Aplicações
Computação gráfica


Machine Learning


Física e engenharia



4.6 Produto Escalar e Vetorial
Produto escalar: resulta em um número → mede alinhamento.


Produto vetorial (em ℝ³): resulta em um vetor perpendicular.



