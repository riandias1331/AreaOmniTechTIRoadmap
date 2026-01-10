1. BIG-O — DOMINE EM < 30 SEGUNDOS
📌 Regras mentais instantâneas
Ignore:
Constantes (O(2n) → O(n))


Termos menores (O(n² + n) → O(n²))


Tabela mental obrigatória
Código
Complexidade
Loop simples
O(n)
Loop dentro de loop
O(n²)
Divide pela metade
O(log n)
Recursão binária
O(2^n)
Hash map lookup
O(1) (amortizado)
Sort
O(n log n)

Exemplo (30s):
for i in range(n):
    for j in range(i, n):
        print(i, j)

→ O(n²) tempo, O(1) espaço.
👉 Regra de ouro:
Tempo = quantas vezes o código roda
 Espaço = memória adicional


# BIG-O — Análise Rápida

## Regras Mentais
- Loops sequenciais → somam
- Loops aninhados → multiplicam
- Divide pela metade → O(log n)
- Hash lookup → O(1) amortizado

## Exemplo: Detectar duplicatas

### JavaScript
```js
function hasDuplicate(arr) {
  const set = new Set();
  for (let x of arr) {
    if (set.has(x)) return true;
    set.add(x);
  }
  return false;
}
### Python
def has_duplicate(arr):
    seen = set()
    for x in arr:
        if x in seen:
            return True
        seen.add(x)
    return False
### Java
boolean hasDuplicate(int[] arr) {
    Set<Integer> set = new HashSet<>();
    for (int x : arr) {
        if (set.contains(x)) return true;
        set.add(x);
    }
    return false;
}

### c#
bool HasDuplicate(int[] arr) {
    var set = new HashSet<int>();
    foreach (var x in arr) {
        if (set.Contains(x)) return true;
        set.Add(x);
    }
    return false;
}


