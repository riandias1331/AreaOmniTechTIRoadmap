# Stack e Queue — exemplos rápidos (JS / Python / C# / Java)

Este arquivo mostra, de forma concisa, como implementar e usar pilhas (stack) e filas (queue) em quatro linguagens comuns. Inclui versões com listas/arrays e implementações eficientes onde aplicável.

## JavaScript

- Pilha (array)

```javascript
const stack = [];
stack.push(1);
stack.push(2);
const top = stack.pop(); // 2
```

- Fila (array — ineficiente para grandes filas por causa de `shift`)

```javascript
const queue = [];
queue.push(1);
queue.push(2);
const first = queue.shift(); // 1 (O(n))
```

- Fila eficiente (array com índice de cabeça)

```javascript
class Queue {
	constructor(){ this._data = []; this._head = 0; }
	enqueue(x){ this._data.push(x); }
	dequeue(){ if(this._head >= this._data.length) return undefined; return this._data[this._head++]; }
	peek(){ return this._data[this._head]; }
}
```

## Python

- Pilha usando `list` (idiomático)

```python
stack = []
stack.append(1)
stack.append(2)
top = stack.pop()  # 2
```

- Fila eficiente com `collections.deque`

```python
from collections import deque
q = deque()
q.append(1)
q.append(2)
first = q.popleft()  # 1
```

- Fila usando `list` (ineficiente: `pop(0)` é O(n))

```python
q = []
q.append(1)
q.append(2)
first = q.pop(0)  # evitar para filas grandes
```

## C# (.NET)

- Usando coleções genéricas (recomendado)

```csharp
using System.Collections.Generic;

var stack = new Stack<int>();
stack.Push(1);
stack.Push(2);
var top = stack.Pop(); // 2

var queue = new Queue<int>();
queue.Enqueue(1);
queue.Enqueue(2);
var first = queue.Dequeue(); // 1
```

- Alternativa com `List<T>` (array/list manual):

```csharp
var list = new List<int>();
// usar list.Add(x) e list.RemoveAt(list.Count-1) para pilha
// usar list.Add(x) e list.RemoveAt(0) para fila (ineficiente)
```

## Java

- Usando `ArrayDeque` (recomendado para ambas)

```java
import java.util.ArrayDeque;
import java.util.Deque;

Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);
stack.push(2);
int top = stack.pop(); // 2

Deque<Integer> queue = new ArrayDeque<>();
queue.addLast(1);
queue.addLast(2);
int first = queue.removeFirst(); // 1
```

- `Stack<E>` existe, mas `ArrayDeque`/`Deque` é preferível em novos códigos.

## Notas rápidas
- "Pilha" = LIFO (Last-In, First-Out). Use `push`/`pop`.
- "Fila" = FIFO (First-In, First-Out). Use `enqueue`/`dequeue` (ou `append`/`popleft` / `addLast`/`removeFirst`).
- Listas/arrays simples funcionam, mas para filas grandes prefira estruturas que suportem operações O(1) (ex.: `deque`, `Queue`, `ArrayDeque`).

Se quiser, eu marco o TODO como concluído e salvo o arquivo (`stack, queue.md`) com estes exemplos. Deseja que eu finalize o TODO agora?


Priority Queue (Heap)
Top K


Scheduling


import heapq
heapq.heappush(h, x)
heapq.heappop(h)
