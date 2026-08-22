# 📊 BIG-O NOTATION — Guia Completo

## Índice
1. [Conceito Fundamental](#conceito-fundamental)
2. [As 5 Complexidades Essenciais](#as-5-complexidades-essenciais)
3. [Regras Mentais](#regras-mentais)
4. [Complexidade de Tempo vs Espaço](#complexidade-de-tempo-vs-espaço)
5. [Análise Detalhada de Cada Complexidade](#análise-detalhada)
6. [Padrões de Código Comuns](#padrões-de-código-comuns)
7. [Exemplos Práticos](#exemplos-práticos)
8. [Estruturas de Dados e Suas Complexidades](#estruturas-de-dados)
9. [Exercícios Práticos](#exercícios-práticos)
10. [Dicas de Aprendizado Rápido](#dicas-de-aprendizado-rápido)

---

## 🎯 Conceito Fundamental

**Big-O Notation** descreve como o tempo/espaço de um algoritmo cresce conforme o tamanho da entrada (n) aumenta.

### 📌 Regras Instantâneas de Simplificação

1. **Ignore constantes**: O(2n) → O(n)
2. **Ignore termos menores**: O(n² + n) → O(n²)
3. **Foque no termo dominante**: O(n³ + 2n² + 5n + 10) → O(n³)

### 💡 Analogia Prática

```
- O(1): Pegar um livro da prateleira
- O(log n): Buscar em um dicionário ordenado
- O(n): Ler todos os livros da prateleira
- O(n log n): Organizar e depois processar cada livro
- O(n²): Comparar cada livro com todos os outros
```

---

## 🚀 As 5 Complexidades Essenciais

| Notação | Nome | Crescimento | Exemplos | n = 1M | Viável? |
|---------|------|-------------|----------|--------|---------|
| **O(1)** | Constante | Nenhum | Acesso array, Hash lookup | 1 op | ✅ Ótimo |
| **O(log n)** | Logarítme | MUITO lento | Binary search, BST | ~20 ops | ✅ Excelente |
| **O(n)** | Linear | Linear | Loop simples, Linear search | 1M ops | ✅ Bom |
| **O(n log n)** | Linear-Log | Pouco mais que linear | Merge sort, Quick sort | ~20M ops | ✅ Aceitável |
| **O(n²)** | Quadrático | Exponencial | Nested loops, Bubble sort | 1T ops | ❌ Péssimo |

### Gráfico Visual de Crescimento

```
O(n²)   ████████ (exponencial - EVITAR!)
O(n log n) ████ (logarítmico - IDEAL!)
O(n)    ███ (linear - BOAS PRÁTICAS)
O(log n) ██ (muito eficiente)
O(1)    █ (perfeito)
        └─────────────────────── n aumenta →
```

---

## 🧠 Regras Mentais

### 1️⃣ Loops Sequenciais → Somam
```python
for i in range(n):     # O(n)
    print(i)
for j in range(n):     # O(n)
    print(j)
# Total: O(n) + O(n) = O(n)  ← SÓ conta o maior!
```

### 2️⃣ Loops Aninhados → Multiplicam
```python
for i in range(n):      # O(n)
    for j in range(n):  # O(n)
        print(i, j)     # O(n²)
```

### 3️⃣ Divide pela Metade → O(log n)
```python
while n > 1:  # Executa log(n) vezes
    n = n // 2
# O(log n)
```

### 4️⃣ Hash Lookup → O(1) Amortizado
```python
my_dict = {"chave": "valor"}
valor = my_dict["chave"]  # O(1)
```

### 5️⃣ Recursão Binária → O(2^n)
```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)  # O(2^n) 😱
```

---

## ⏱️ Complexidade de Tempo vs Espaço

### Tempo (Time Complexity)
**Quantas operações o código executa?**

```python
def find_sum(arr):
    total = 0      # 1 operação
    for x in arr:  # n iterações
        total += x # 1 operação por iteração
    return total   # 1 operação
# Total: 1 + n + 1 = O(n)
```

### Espaço (Space Complexity)
**Quanta memória ADICIONAL é usada?**

```python
def create_copies(arr, n):
    copies = []            # O(1)
    for i in range(n):
        copies.append(arr[:])  # O(n) memória por cópia
    return copies          # Total: O(n²) espaço!
```

---

## 📈 Análise Detalhada de Cada Complexidade

### 1. O(1) — Constante ✅

**Características**: Tempo/espaço não cresce com a entrada

**Exemplos de Código**:
```javascript
// ✅ O(1)
function getFirstElement(arr) {
    return arr[0];  // Sempre 1 operação
}

function setHashMapValue(map, key, value) {
    map[key] = value;  // Operação instantânea
}
```

**Quando Usar**: Sempre que possível!

---

### 2. O(log n) — Logarítme ✅

**Características**: Divide o problema pela metade cada vez

**Exemplo: Binary Search**
```javascript
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
// O(log n) tempo, O(1) espaço
```

**Por que O(log n)?**
```
n = 16: 16 → 8 → 4 → 2 → 1  (4 passos = log₂16)
n = 1M: ~20 passos 🚀
```

---

### 3. O(n) — Linear ✅

**Características**: Uma única passagem pelos dados

**Exemplos**:
```python
# ✅ O(n)
def linear_search(arr, target):
    for x in arr:  # Percorre cada elemento uma vez
        if x == target:
            return True
    return False

# ✅ O(n)
def find_max(arr):
    max_val = arr[0]
    for x in arr[1:]:  # O(n) apesar do slice
        max_val = max(max_val, x)
    return max_val
```

**Quando Usar**: Quando precisa processar cada elemento

---

### 4. O(n log n) — Linear-Logarítme ✅

**Características**: Combina processamento linear com divisão

**Exemplos**:
```javascript
// O(n log n) - Merge Sort
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));      // log(n) níveis
    const right = mergeSort(arr.slice(mid));        // n operações por nível
    
    return merge(left, right);                       // O(n log n) total
}

// O(n) para cada nível de recursão × log(n) níveis = O(n log n)
```

**Quando Usar**: Sorts eficientes (Merge Sort, Quick Sort, Heap Sort)

---

### 5. O(n²) — Quadrático ❌

**Características**: Loops aninhados, comparação de cada elemento com todos

**Exemplos**:
```python
# ❌ O(n²) - Bubble Sort
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):          # O(n)
        for j in range(n-1):    # O(n)
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

# ❌ O(n²) - Nested loops genérico
def find_all_pairs(arr):
    pairs = []
    for i in range(len(arr)):
        for j in range(i+1, len(arr)):  # O(n²)
            pairs.append((arr[i], arr[j]))
    return pairs
```

**Problema**: n = 1 milhão → 1 trilhão operações 💀

**Quando se vê**: Muito tempo em entrevistas e problemas "óbvios"

---

### Complexidades Avançadas (Conhecer)

| Notação | Nome | Crescimento |
|---------|------|------------|
| O(n³) | Cúbica | 3 loops aninhados |
| O(2^n) | Exponencial | Recursão sem otimização |
| O(n!) | Factorial | Permutações brute-force |

---

## 🔍 Padrões de Código Comuns

### Padrão → Complexidade

```python
# Padrão 1: Loop simples
for i in range(n):
    # O(n)

# Padrão 2: Loops sequenciais
for i in range(n):
    pass
for j in range(n):
    pass
# O(n) + O(n) = O(n)

# Padrão 3: Loops aninhados
for i in range(n):
    for j in range(n):
        pass
# O(n²)

# Padrão 4: Loop com divisão
while n > 0:
    n = n // 2
# O(log n)

# Padrão 5: Recursão simples
def func(n):
    func(n-1)  # chamada única
# O(n)

# Padrão 6: Recursão binária (Fibonacci)
def func(n):
    func(n-1) + func(n-2)  # 2 chamadas
# O(2^n)

# Padrão 7: Hash map/set
hash_table[key]       # O(1)
hash_table[key] = val # O(1)

# Padrão 8: Array append/split
arr.append(x)         # O(1) amortizado
arr = arr[1:]         # O(n) cria cópia!
```

---

## 💻 Exemplos Práticos

### Exemplo 1: Detectar Duplicatas

**Solução Lenta ❌**
```python
def has_duplicate_slow(arr):
    for i in range(len(arr)):
        for j in range(i+1, len(arr)):  # O(n²)
            if arr[i] == arr[j]:
                return True
    return False
```

**Solução Ótima ✅**
```python
def has_duplicate_fast(arr):
    seen = set()
    for x in arr:  # O(n)
        if x in seen:
            return True
        seen.add(x)
    return False
# O(n) tempo, O(n) espaço
```

### Implementações em Múltiplas Linguagens

**JavaScript**
```javascript
function hasDuplicate(arr) {
    const seen = new Set();
    for (const x of arr) {
        if (seen.has(x)) return true;
        seen.add(x);
    }
    return false;
}
```

**Python**
```python
def has_duplicate(arr):
    return len(arr) != len(set(arr))
# O(n) e mais Pythônico!
```

**Java**
```java
boolean hasDuplicate(int[] arr) {
    Set<Integer> seen = new HashSet<>();
    for (int x : arr) {
        if (seen.contains(x)) return true;
        seen.add(x);
    }
    return false;
}
```

**C#**
```csharp
bool HasDuplicate(int[] arr) {
    var seen = new HashSet<int>();
    foreach (int x in arr) {
        if (seen.Contains(x)) return true;
        seen.Add(x);
    }
    return false;
}
```

---

### Exemplo 2: Dois Números que Somam Target

**Abordagem Brute Force ❌ O(n²)**
```python
def two_sum_slow(arr, target):
    for i in range(len(arr)):
        for j in range(i+1, len(arr)):
            if arr[i] + arr[j] == target:
                return (arr[i], arr[j])
    return None
```

**Abordagem Hash Map ✅ O(n)**
```python
def two_sum_fast(arr, target):
    seen = {}
    for x in arr:
        complement = target - x
        if complement in seen:
            return (complement, x)
        seen[x] = True
    return None
```

---

### Exemplo 3: Encontrar Máximo e Mínimo

```python
def find_max_min(arr):
    if not arr:
        return None, None
    
    max_val = min_val = arr[0]
    for x in arr[1:]:  # O(n)
        if x > max_val:
            max_val = x
        if x < min_val:
            min_val = x
    
    return max_val, min_val
# O(n) tempo, O(1) espaço
```

---

## 📚 Estruturas de Dados e Suas Complexidades

| Estrutura | Acesso | Busca | Inserção | Remoção |
|-----------|--------|-------|----------|---------|
| Array | O(1) | O(n) | O(n) | O(n) |
| Linked List | O(n) | O(n) | O(1)* | O(1)* |
| Hash Table | N/A | O(1) | O(1) | O(1) |
| Binary Search Tree | O(log n)* | O(log n)* | O(log n)* | O(log n)* |
| Heap | O(1) | O(n) | O(log n) | O(log n) |
| Graph | N/A | O(V+E) | O(1) | O(1) |

\* Caso médio/melhor

---

## Algoritmos Comuns e Suas Complexidades

| Algoritmo | Tempo | Espaço | Melhor Caso |
|-----------|-------|--------|------------|
| Bubble Sort | O(n²) | O(1) | O(n) |
| Selection Sort | O(n²) | O(1) | O(n²) |
| Insertion Sort | O(n²) | O(1) | O(n) |
| Merge Sort | O(n log n) | O(n) | O(n log n) |
| Quick Sort | O(n log n) | O(log n) | O(n²) worst |
| Heap Sort | O(n log n) | O(1) | O(n log n) |
| Counting Sort | O(n + k) | O(k) | O(n + k) |
| Binary Search | O(log n) | O(1) | O(log n) |
| Linear Search | O(n) | O(1) | O(1) |
| DFS | O(V + E) | O(V) | O(V + E) |
| BFS | O(V + E) | O(V) | O(V + E) |

---

## 🎓 Exercícios Práticos

### Nível 1: Identificar Complexidade

**Exercício 1.1**: Qual é a complexidade?
```python
def sum_all(arr):
    total = 0
    for x in arr:
        total += x
    return total
```
<details>
<summary>✅ Resposta</summary>
O(n) - Loop simples: 1 passagem pelos elementos
</details>

**Exercício 1.2**: Qual é a complexidade?
```python
def check_sorted(arr):
    for i in range(len(arr) - 1):
        if arr[i] > arr[i + 1]:
            return False
    return True
```
<details>
<summary>✅ Resposta</summary>
O(n) - Pior caso: percorre todo o array sem encontrar desordenação
</details>

**Exercício 1.3**: Qual é a complexidade?
```python
def matrix_sum(matrix):
    total = 0
    for row in matrix:       # n linhas
        for element in row:  # m colunas
            total += element
    return total
```
<details>
<summary>✅ Resposta</summary>
O(n × m) ou O(n²) se matriz quadrada - Loops aninhados
</details>

**Exercício 1.4**: Qual é a complexidade?
```python
def print_powers(n):
    power = 1
    while power < n:
        print(power)
        power *= 2
```
<details>
<summary>✅ Resposta</summary>
O(log n) - Multiplicar por 2 é divdir o intervalo pela metade
</details>

---

### Nível 2: Otimizar Código

**Exercício 2.1**: Otimize este código
```python
def find_element(arr, target):
    for i in range(len(arr)):
        for j in range(len(arr)):
            if arr[i] + arr[j] == target:
                return True
    return False
```
**Dica**: Use hash map
<details>
<summary>✅ Solução</summary>

```python
def find_element(arr, target):
    seen = {}
    for num in arr:
        complement = target - num
        if complement in seen:
            return True
        seen[num] = True
    return False
# De O(n²) para O(n)!
```
</details>

**Exercício 2.2**: Otimize este código
```python
def remove_duplicates_slow(arr):
    result = []
    for i in range(len(arr)):
        if arr[i] not in result:  # O(n) cada verificação!
            result.append(arr[i])
    return result
```
<details>
<summary>✅ Solução</summary>

```python
def remove_duplicates_fast(arr):
    return list(set(arr))
# De O(n²) para O(n)!
# Ou com ordem preservada:
def remove_duplicates_ordered(arr):
    seen = set()
    result = []
    for x in arr:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result
```
</details>

**Exercício 2.3**: Qual é mais eficiente?

Opção A:
```python
def solution_a(arr):
    arr.sort()  # O(n log n)
    return arr
```

Opção B:
```python
def solution_b(arr):
    for i in range(len(arr)):  # O(n²)
        for j in range(i+1, len(arr)):
            if arr[i] > arr[j]:
                arr[i], arr[j] = arr[j], arr[i]
    return arr
```
<details>
<summary>✅ Resposta</summary>
A é melhor! O(n log n) vs O(n²). Para n=1M: 20M vs 1T operações
</details>

---

### Nível 3: Análise Completa

**Exercício 3.1**: Analise completamente este código

```python
def find_all_pairs_with_sum(arr, target):
    result = []
    seen = {}
    
    for num in arr:  # O(n)
        complement = target - num
        if complement in seen:  # O(1)
            result.append((num, complement))
        seen[num] = True  # O(1)
    
    return result
```

**Pergunta**: Qual é a complexidade de tempo? E de espaço?

<details>
<summary>✅ Resposta</summary>

**Tempo**: O(n) - Um loop simples com operações O(1) cada

**Espaço**: O(n) - Hash map armazena até n elementos

</details>

**Exercício 3.2**: Otimize para O(log n)

```python
def search_in_rotated_array(arr, target):
    # Você deve encontrar target em O(log n)
    # Array está rotacionado e ordenado
    pass
```

**Dica**: Use binary search adaptado

<details>
<summary>✅ Solução (Conceitual)</summary>

Use Binary Search alterado:
1. Identifique qual metade é ordenada
2. Verifique se target está nessa metade
3. Elimine metade que não contém target
4. Repita = O(log n)

</details>

---

### Nível 4: Desafios

**Exercício 4.1**: Melhores Complexidades

Para cada problema, indique a melhor complexidade possível:

1. **Encontrar elemento em array não ordenado**
   <details><summary>Resposta</summary>O(n) - deve verificar cada elemento</details>

2. **Encontrar elemento em array ordenado**
   <details><summary>Resposta</summary>O(log n) - binary search</details>

3. **Ordenar array aleatório**
   <details><summary>Resposta</summary>O(n log n) - limite teórico</details>

4. **Verificar se existe duplicata**
   <details><summary>Resposta</summary>O(n) - com hash set</details>

5. **Acessar elemento no índice 5**
   <details><summary>Resposta</summary>O(1) - acesso direto</details>

---

## ⚡ Dicas de Aprendizado Rápido

### 1. **Memorize o Padrão → Notação**
- Loop simples = O(n)
- Loop duplo = O(n²)
- Divide por 2 = O(log n)
- Combo = O(n log n)

### 2. **Teste com Números**
```
n = 10:      n = 100:     n = 1000:    n = 1.000.000
O(1):   1       1             1             1
O(log n): 3.32  6.64         10            20
O(n):   10     100         1.000       1.000.000
O(n²):  100   10.000    1.000.000  1.000.000.000.000 ❌
```

### 3. **Regra de Ouro**
```
Se está contado operações → O(n)
Se está dividindo → O(log n)
Se está aninhando → O(n²)
```

### 4. **Método de Análise Rápida**
1. **Identifique loops**: Simples? Aninhado?
2. **Conte iterações**: n, n/2, log(n)?
3. **Multiplique/some**: Loops aninhados multiplicam
4. **Simplifique**: Ignore constantes e termos menores

### 5. **Visualize o Crescimento**
```
      tempo ↑
        │     O(n²) 📈
        │    /
        │   / O(n log n)
        │  / O(n)
        │/─── O(log n)
        │━━━ O(1)
        └─────────────→ n
```

### 6. **Dica de Entrevista**
```
"Vou começar com solução O(n²) e depois otimizar..."
↓
Melhor abordagem! Mostra pensamento crítico
```

### 7. **Checklist de Análise**

- [ ] Quantos loops tem?
- [ ] Os loops são aninhados?
- [ ] Tem recursão?
- [ ] Usa hash map/set?
- [ ] Divide o input?
- [ ] Qual é o termo dominante?
- [ ] Precisa de espaço extra?

---

## 📋 Tabela de Referência Rápida

```
TEMPO CRESCENTE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PADRÕES COMUNS:
Loop simples                          → O(n)
Loop duplo                            → O(n²)
Divide by 2                           → O(log n)
Loop × Divide                         → O(n log n)
Recursão binária sem cache            → O(2^n)
Hash map lookup                       → O(1)
Array access [i]                      → O(1)
Array slice arr[:]                    → O(n)
```

---

## 🎯 Próximos Passos

1. **Pratique identificar**: Leia código e diga a complexidade
2. **Otimize problemas**: Comece com solução brute force, depois otimize
3. **Estude padrões**: Memorize os principais padrões
4. **Implemente**: Code todos os exemplos em sua linguagem
5. **Resolva problemas**: LeetCode Easy → Medium

## 🔗 Recursos Recomendados
- LeetCode: Problemas com diferentes complexidades
- HackerRank: Visualizador de complexidades
- BigOCheatSheet: Referência visual rápida

---

**Última atualização**: Março 2026

Domine isso em 3-5 dias de prática consistente! 🚀


