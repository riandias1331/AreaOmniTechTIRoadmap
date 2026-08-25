# 2º Semestre – Superfaculdade AreaTIOmnitech: Estruturas de Dados e Algoritmos I

**2º Semestre – Superfaculdade AreaTIOmnitech**

---

## 📖 Introdução

Estruturas de dados organizam informações para acesso e manipulação eficientes. Algoritmos definem os passos para processar essas informações. 

Neste material, você aprenderá as principais estruturas de dados, suas operações, complexidades computacionais (Big-O), aplicações práticas e implementações em **JavaScript, Python, Java e C#**.

---

## 📚 Índice de Estruturas

1. [Pilhas (Stack)](#1-pilhas-stack) - LIFO
2. [Filas (Queue)](#2-filas-queue) - FIFO
3. [Listas Ligadas (Linked List)](#3-listas-ligadas-linked-list)
4. [Árvores (Trees)](#4-árvores-trees)
5. [Grafos (Graphs)](#5-grafos-graphs)
6. [Hash Tables (Tabelas de Hash)](#6-hash-tables)
7. [Heaps (Montes)](#7-heaps)

---

## 1️⃣ Pilhas (Stack)

### 📌 Definição
Estrutura **LIFO** (Last In, First Out) onde o último elemento inserido é o primeiro a ser removido. Imagine uma pilha de pratos: você remove o prato do topo.

### ⏱️ Complexidade de Operações
| Operação | Complexidade |
|----------|-------------|
| push (inserir) | O(1) |
| pop (remover) | O(1) |
| peek (consultar topo) | O(1) |

### 💡 Aplicações
- Funções recursivas (pilha de chamadas)
- Desfazer ações (undo) em editores
- Avaliação de expressões matemáticas
- Verificação de parênteses balanceados
- Navegação em histórico

### 🔗 Algoritmos Relacionados
- Avaliação de expressões pós-fixas (RPN)
- Verificação de parênteses/chaves balanceadas
- Busca em profundidade (DFS)

### 💻 Implementações

#### JavaScript
```javascript
class Stack {
  constructor() {
    this.items = [];
  }
  
  push(element) {
    this.items.push(element);
  }
  
  pop() {
    return this.items.pop();
  }
  
  peek() {
    return this.items[this.items.length - 1];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
  
  size() {
    return this.items.length;
  }
}

// Uso
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack.pop()); // 3
console.log(stack.peek()); // 2
```

#### Python
```python
class Stack:
    def __init__(self):
        self.items = []
    
    def push(self, item):
        self.items.append(item)
    
    def pop(self):
        return self.items.pop() if not self.is_empty() else None
    
    def peek(self):
        return self.items[-1] if not self.is_empty() else None
    
    def is_empty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)

# Uso
stack = Stack()
stack.push(1)
stack.push(2)
stack.push(3)
print(stack.pop())    # 3
print(stack.peek())   # 2
```

#### Java
```java
import java.util.ArrayList;

class Stack {
    private ArrayList<Integer> items = new ArrayList<>();
    
    public void push(int element) {
        items.add(element);
    }
    
    public int pop() {
        return items.isEmpty() ? null : items.remove(items.size() - 1);
    }
    
    public int peek() {
        return items.isEmpty() ? null : items.get(items.size() - 1);
    }
    
    public boolean isEmpty() {
        return items.isEmpty();
    }
    
    public int size() {
        return items.size();
    }
}

// Uso
Stack stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
System.out.println(stack.pop());   // 3
System.out.println(stack.peek());  // 2
```

#### C#
```csharp
using System;
using System.Collections.Generic;

class Stack {
    private List<int> items = new List<int>();
    
    public void Push(int element) {
        items.Add(element);
    }
    
    public int Pop() {
        if (items.Count == 0) return -1;
        int value = items[items.Count - 1];
        items.RemoveAt(items.Count - 1);
        return value;
    }
    
    public int Peek() {
        return items.Count == 0 ? -1 : items[items.Count - 1];
    }
    
    public bool IsEmpty() {
        return items.Count == 0;
    }
    
    public int Size() {
        return items.Count;
    }
}

// Uso
Stack stack = new Stack();
stack.Push(1);
stack.Push(2);
stack.Push(3);
Console.WriteLine(stack.Pop());    // 3
Console.WriteLine(stack.Peek());   // 2
```

---

## 2️⃣ Filas (Queue)

### 📌 Definição
Estrutura **FIFO** (First In, First Out) onde o primeiro elemento inserido é o primeiro a ser removido. Pense em uma fila de banco: quem chega primeiro sai primeiro.

### ⏱️ Complexidade de Operações
| Operação | Complexidade |
|----------|-------------|
| enqueue (inserir) | O(1) |
| dequeue (remover) | O(1) |
| peek (consultar início) | O(1) |

### 💡 Aplicações
- Escalonamento de processos em SO
- Filas de impressão
- Buffers em streaming
- Processamento de tarefas
- Simulação de cenários do mundo real

### 🔗 Algoritmos Relacionados
- Busca em largura (BFS)
- Simulação de processos
- Round-robin scheduling

### 💻 Implementações

#### JavaScript
```javascript
class Queue {
  constructor() {
    this.items = [];
  }
  
  enqueue(element) {
    this.items.push(element);
  }
  
  dequeue() {
    return this.items.shift();
  }
  
  peek() {
    return this.items[0];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
  
  size() {
    return this.items.length;
  }
}

// Uso
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
console.log(queue.dequeue()); // 1
console.log(queue.peek());    // 2
```

#### Python
```python
class Queue:
    def __init__(self):
        self.items = []
    
    def enqueue(self, item):
        self.items.append(item)
    
    def dequeue(self):
        return self.items.pop(0) if not self.is_empty() else None
    
    def peek(self):
        return self.items[0] if not self.is_empty() else None
    
    def is_empty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)

# Uso
queue = Queue()
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
print(queue.dequeue())  # 1
print(queue.peek())     # 2
```

#### Java
```java
import java.util.ArrayList;

class Queue {
    private ArrayList<Integer> items = new ArrayList<>();
    
    public void enqueue(int element) {
        items.add(element);
    }
    
    public int dequeue() {
        return items.isEmpty() ? null : items.remove(0);
    }
    
    public int peek() {
        return items.isEmpty() ? null : items.get(0);
    }
    
    public boolean isEmpty() {
        return items.isEmpty();
    }
    
    public int size() {
        return items.size();
    }
}

// Uso
Queue queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
System.out.println(queue.dequeue()); // 1
System.out.println(queue.peek());    // 2
```

#### C#
```csharp
using System;
using System.Collections.Generic;

class Queue {
    private List<int> items = new List<int>();
    
    public void Enqueue(int element) {
        items.Add(element);
    }
    
    public int Dequeue() {
        if (items.Count == 0) return -1;
        int value = items[0];
        items.RemoveAt(0);
        return value;
    }
    
    public int Peek() {
        return items.Count == 0 ? -1 : items[0];
    }
    
    public bool IsEmpty() {
        return items.Count == 0;
    }
    
    public int Size() {
        return items.Count;
    }
}

// Uso
Queue queue = new Queue();
queue.Enqueue(1);
queue.Enqueue(2);
queue.Enqueue(3);
Console.WriteLine(queue.Dequeue()); // 1
Console.WriteLine(queue.Peek());    // 2
```

---

## 3️⃣ Listas Ligadas (Linked List)

### 📌 Definição
Sequência de nós conectados, cada um com um valor e um ponteiro para o próximo nó. Permite inserção e remoção dinâmica sem realocação de memória.

### ⏱️ Complexidade de Operações
| Operação | Complexidade |
|----------|-------------|
| Inserção no início | O(1) |
| Inserção no fim | O(n) |
| Remoção | O(n) |
| Busca | O(n) |
| Acesso por índice | O(n) |

### 📦 Tipos
- **Simples**: Unidirecional (apenas próximo)
- **Duplamente Ligada**: Bidirecional (próximo e anterior)
- **Circular**: Última aponta para primeira

### 💡 Aplicações
- Gerenciamento de memória em SO
- Listas dinâmicas em editores
- Histórico de navegação
- Implementação de filas e pilhas
- Cache LRU

### 🔗 Algoritmos Relacionados
- Busca linear O(n)
- Inversão de lista
- Detecção de ciclos
- Merge de listas

### 💻 Implementações

#### JavaScript
```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }
  
  append(data) {
    const newNode = new Node(data);
    if (this.head === null) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = newNode;
    }
  }
  
  prepend(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }
  
  delete(data) {
    if (this.head?.data === data) {
      this.head = this.head.next;
    } else {
      let current = this.head;
      while (current?.next) {
        if (current.next.data === data) {
          current.next = current.next.next;
          return;
        }
        current = current.next;
      }
    }
  }
  
  search(data) {
    let current = this.head;
    while (current) {
      if (current.data === data) return true;
      current = current.next;
    }
    return false;
  }
  
  print() {
    let current = this.head;
    let result = "";
    while (current) {
      result += current.data + " -> ";
      current = current.next;
    }
    console.log(result + "null");
  }
}

// Uso
const list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.prepend(0);
list.print();     // 0 -> 1 -> 2 -> 3 -> null
list.delete(2);
list.print();     // 0 -> 1 -> 3 -> null
console.log(list.search(1)); // true
```

#### Python
```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, data):
        new_node = Node(data)
        if self.head is None:
            self.head = new_node
        else:
            current = self.head
            while current.next is not None:
                current = current.next
            current.next = new_node
    
    def prepend(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
    
    def delete(self, data):
        if self.head and self.head.data == data:
            self.head = self.head.next
        else:
            current = self.head
            while current and current.next:
                if current.next.data == data:
                    current.next = current.next.next
                    return
                current = current.next
    
    def search(self, data):
        current = self.head
        while current:
            if current.data == data:
                return True
            current = current.next
        return False
    
    def print_list(self):
        current = self.head
        result = ""
        while current:
            result += str(current.data) + " -> "
            current = current.next
        print(result + "None")

# Uso
lista = LinkedList()
lista.append(1)
lista.append(2)
lista.append(3)
lista.prepend(0)
lista.print_list()  # 0 -> 1 -> 2 -> 3 -> None
lista.delete(2)
lista.print_list()  # 0 -> 1 -> 3 -> None
print(lista.search(1))  # True
```

#### Java
```java
class Node {
    int data;
    Node next;
    Node(int data) {
        this.data = data;
    }
}

class LinkedList {
    private Node head;
    
    public void append(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
        } else {
            Node current = head;
            while (current.next != null) {
                current = current.next;
            }
            current.next = newNode;
        }
    }
    
    public void prepend(int data) {
        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;
    }
    
    public void delete(int data) {
        if (head != null && head.data == data) {
            head = head.next;
        } else {
            Node current = head;
            while (current != null && current.next != null) {
                if (current.next.data == data) {
                    current.next = current.next.next;
                    return;
                }
                current = current.next;
            }
        }
    }
    
    public boolean search(int data) {
        Node current = head;
        while (current != null) {
            if (current.data == data) return true;
            current = current.next;
        }
        return false;
    }
    
    public void print() {
        Node current = head;
        while (current != null) {
            System.out.print(current.data + " -> ");
            current = current.next;
        }
        System.out.println("null");
    }
}

// Uso
LinkedList list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.prepend(0);
list.print();        // 0 -> 1 -> 2 -> 3 -> null
list.delete(2);
list.print();        // 0 -> 1 -> 3 -> null
System.out.println(list.search(1)); // true
```

#### C#
```csharp
using System;

class Node {
    public int Data { get; set; }
    public Node Next { get; set; }
    
    public Node(int data) {
        Data = data;
    }
}

class LinkedList {
    private Node head;
    
    public void Append(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
        } else {
            Node current = head;
            while (current.Next != null) {
                current = current.Next;
            }
            current.Next = newNode;
        }
    }
    
    public void Prepend(int data) {
        Node newNode = new Node(data);
        newNode.Next = head;
        head = newNode;
    }
    
    public void Delete(int data) {
        if (head != null && head.Data == data) {
            head = head.Next;
        } else {
            Node current = head;
            while (current != null && current.Next != null) {
                if (current.Next.Data == data) {
                    current.Next = current.Next.Next;
                    return;
                }
                current = current.Next;
            }
        }
    }
    
    public bool Search(int data) {
        Node current = head;
        while (current != null) {
            if (current.Data == data) return true;
            current = current.Next;
        }
        return false;
    }
    
    public void Print() {
        Node current = head;
        while (current != null) {
            Console.Write(current.Data + " -> ");
            current = current.Next;
        }
        Console.WriteLine("null");
    }
}

// Uso
LinkedList list = new LinkedList();
list.Append(1);
list.Append(2);
list.Append(3);
list.Prepend(0);
list.Print();        // 0 -> 1 -> 2 -> 3 -> null
list.Delete(2);
list.Print();        // 0 -> 1 -> 3 -> null
Console.WriteLine(list.Search(1)); // true
```

---

## 4️⃣ Árvores (Trees)

### 📌 Definição
Estruturas hierárquicas onde nós são conectados em forma de árvore. Cada nó tem um ou mais filhos. Usadas para busca eficiente e organização hierárquica.

### ⏱️ Complexidade de Operações (Árvore Binária de Busca)
| Operação | Melhor/Médio | Pior |
|----------|-------------|------|
| Inserção | O(log n) | O(n) |
| Busca | O(log n) | O(n) |
| Remoção | O(log n) | O(n) |
| Travessia | O(n) | O(n) |

### 📦 Tipos
- **Árvore Binária de Busca**: Esquerda < Pai < Direita
- **AVL**: Auto-balanceada (altura diferença ≤ 1)
- **Red-Black**: Auto-balanceada com cores
- **B-Tree**: Para bancos de dados

### 💡 Aplicações
- Sistemas de arquivos
- Índices de bancos de dados
- Análise de sintaxe em compiladores
- Busca eficiente

### 🔗 Algoritmos Relacionados
- DFS (Depth-First Search)
- Travessias: In-ordem, Pré-ordem, Pós-ordem
- Balanceamento de árvores

### 💻 Implementações

#### JavaScript
```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  
  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
    } else {
      this._insertNode(this.root, newNode);
    }
  }
  
  _insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (node.left === null) {
        node.left = newNode;
      } else {
        this._insertNode(node.left, newNode);
      }
    } else {
      if (node.right === null) {
        node.right = newNode;
      } else {
        this._insertNode(node.right, newNode);
      }
    }
  }
  
  search(value, node = this.root) {
    if (node === null) return false;
    if (value === node.value) return true;
    if (value < node.value) return this.search(value, node.left);
    return this.search(value, node.right);
  }
  
  inOrder(node = this.root, result = []) {
    if (node !== null) {
      this.inOrder(node.left, result);
      result.push(node.value);
      this.inOrder(node.right, result);
    }
    return result;
  }
  
  preOrder(node = this.root, result = []) {
    if (node !== null) {
      result.push(node.value);
      this.preOrder(node.left, result);
      this.preOrder(node.right, result);
    }
    return result;
  }
}

// Uso
const tree = new BinarySearchTree();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
console.log("In-Order:", tree.inOrder());     // [3, 5, 7, 10, 15]
console.log("Pre-Order:", tree.preOrder());   // [10, 5, 3, 7, 15]
console.log(tree.search(7));                  // true
```

#### Python
```python
class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BinarySearchTree:
    def __init__(self):
        self.root = None
    
    def insert(self, value):
        if self.root is None:
            self.root = Node(value)
        else:
            self._insert_node(self.root, value)
    
    def _insert_node(self, node, value):
        if value < node.value:
            if node.left is None:
                node.left = Node(value)
            else:
                self._insert_node(node.left, value)
        else:
            if node.right is None:
                node.right = Node(value)
            else:
                self._insert_node(node.right, value)
    
    def search(self, value, node=None):
        if node is None:
            node = self.root
        if node is None:
            return False
        if value == node.value:
            return True
        elif value < node.value:
            return self.search(value, node.left)
        else:
            return self.search(value, node.right)
    
    def in_order(self, node=None, result=None):
        if result is None:
            result = []
        if node is None:
            node = self.root
        if node is not None:
            self.in_order(node.left, result)
            result.append(node.value)
            self.in_order(node.right, result)
        return result
    
    def pre_order(self, node=None, result=None):
        if result is None:
            result = []
        if node is None:
            node = self.root
        if node is not None:
            result.append(node.value)
            self.pre_order(node.left, result)
            self.pre_order(node.right, result)
        return result

# Uso
tree = BinarySearchTree()
tree.insert(10)
tree.insert(5)
tree.insert(15)
tree.insert(3)
tree.insert(7)
print("In-Order:", tree.in_order())    # [3, 5, 7, 10, 15]
print("Pre-Order:", tree.pre_order())  # [10, 5, 3, 7, 15]
print(tree.search(7))                   # True
```

#### Java
```java
class Node {
    int value;
    Node left, right;
    Node(int value) {
        this.value = value;
    }
}

class BinarySearchTree {
    private Node root;
    
    public void insert(int value) {
        if (root == null) {
            root = new Node(value);
        } else {
            insertNode(root, value);
        }
    }
    
    private void insertNode(Node node, int value) {
        if (value < node.value) {
            if (node.left == null) {
                node.left = new Node(value);
            } else {
                insertNode(node.left, value);
            }
        } else {
            if (node.right == null) {
                node.right = new Node(value);
            } else {
                insertNode(node.right, value);
            }
        }
    }
    
    public boolean search(int value) {
        return searchNode(root, value);
    }
    
    private boolean searchNode(Node node, int value) {
        if (node == null) return false;
        if (value == node.value) return true;
        if (value < node.value) return searchNode(node.left, value);
        return searchNode(node.right, value);
    }
    
    public void inOrder(Node node) {
        if (node != null) {
            inOrder(node.left);
            System.out.print(node.value + " ");
            inOrder(node.right);
        }
    }
}

// Uso
BinarySearchTree tree = new BinarySearchTree();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
System.out.print("In-Order: ");
tree.inOrder(tree.root); // 3 5 7 10 15
System.out.println();
System.out.println(tree.search(7)); // true
```

#### C#
```csharp
using System;

class Node {
    public int Value { get; set; }
    public Node Left { get; set; }
    public Node Right { get; set; }
    
    public Node(int value) {
        Value = value;
    }
}

class BinarySearchTree {
    private Node root;
    
    public void Insert(int value) {
        if (root == null) {
            root = new Node(value);
        } else {
            InsertNode(root, value);
        }
    }
    
    private void InsertNode(Node node, int value) {
        if (value < node.Value) {
            if (node.Left == null) {
                node.Left = new Node(value);
            } else {
                InsertNode(node.Left, value);
            }
        } else {
            if (node.Right == null) {
                node.Right = new Node(value);
            } else {
                InsertNode(node.Right, value);
            }
        }
    }
    
    public bool Search(int value) {
        return SearchNode(root, value);
    }
    
    private bool SearchNode(Node node, int value) {
        if (node == null) return false;
        if (value == node.Value) return true;
        if (value < node.Value) return SearchNode(node.Left, value);
        return SearchNode(node.Right, value);
    }
    
    public void InOrder(Node node) {
        if (node != null) {
            InOrder(node.Left);
            Console.Write(node.Value + " ");
            InOrder(node.Right);
        }
    }
}

// Uso
BinarySearchTree tree = new BinarySearchTree();
tree.Insert(10);
tree.Insert(5);
tree.Insert(15);
tree.Insert(3);
tree.Insert(7);
Console.Write("In-Order: ");
tree.InOrder(tree.root); // 3 5 7 10 15
Console.WriteLine();
Console.WriteLine(tree.Search(7)); // true
```

---

## 5️⃣ Grafos (Graphs)

### 📌 Definição
Conjunto de nós (vértices) conectados por arestas. Usados para representar redes: redes sociais, mapas, sistemas de recomendação, etc.

### ⏱️ Complexidade de Operações
| Operação | Complexidade |
|----------|-------------|
| Adição de vértice | O(1) |
| Adição de aresta | O(1) |
| BFS/DFS | O(V + E) |
| Dijkstra | O((V + E) log V) |

### 📦 Tipos
- **Direcionado**: Arestas com direção (A→B)
- **Não direcionado**: Arestas sem direção (A↔B)
- **Ponderado**: Arestas com peso
- **Não ponderado**: Sem peso

### 💡 Aplicações
- GPS e roteamento
- Redes sociais
- Recomendação de amigos
- Análise de dependências
- Detecção de ciclos

### 🔗 Algoritmos Relacionados
- **BFS** (Breadth-First Search): O(V + E)
- **DFS** (Depth-First Search): O(V + E)
- **Dijkstra**: Caminho mais curto em grafo ponderado
- **Kruskal/Prim**: Árvore geradora mínima

### 💻 Implementações

#### JavaScript
```javascript
class Graph {
  constructor() {
    this.adjacencyList = {};
  }
  
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  
  addEdge(v1, v2) {
    this.adjacencyList[v1].push(v2);
    this.adjacencyList[v2].push(v1);
  }
  
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    visited.add(start);
    const result = [];
    
    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);
      
      for (const neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return result;
  }
  
  dfs(start) {
    const visited = new Set();
    const result = [];
    this._dfsHelper(start, visited, result);
    return result;
  }
  
  _dfsHelper(vertex, visited, result) {
    visited.add(vertex);
    result.push(vertex);
    
    for (const neighbor of this.adjacencyList[vertex]) {
      if (!visited.has(neighbor)) {
        this._dfsHelper(neighbor, visited, result);
      }
    }
  }
}

// Uso
const graph = new Graph();
graph.addVertex('A');
graph.addVertex('B');
graph.addVertex('C');
graph.addVertex('D');
graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');

console.log("BFS:", graph.bfs('A'));  // ['A', 'B', 'C', 'D']
console.log("DFS:", graph.dfs('A'));  // ['A', 'B', 'D', 'C']
```

#### Python
```python
from collections import defaultdict, deque

class Graph:
    def __init__(self):
        self.adjacency_list = defaultdict(list)
    
    def add_edge(self, v1, v2):
        self.adjacency_list[v1].append(v2)
        self.adjacency_list[v2].append(v1)
    
    def bfs(self, start):
        visited = set()
        queue = deque([start])
        visited.add(start)
        result = []
        
        while queue:
            vertex = queue.popleft()
            result.append(vertex)
            
            for neighbor in self.adjacency_list[vertex]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)
        return result
    
    def dfs(self, start):
        visited = set()
        result = []
        self._dfs_helper(start, visited, result)
        return result
    
    def _dfs_helper(self, vertex, visited, result):
        visited.add(vertex)
        result.append(vertex)
        
        for neighbor in self.adjacency_list[vertex]:
            if neighbor not in visited:
                self._dfs_helper(neighbor, visited, result)

# Uso
graph = Graph()
graph.add_edge('A', 'B')
graph.add_edge('A', 'C')
graph.add_edge('B', 'D')

print("BFS:", graph.bfs('A'))  # ['A', 'B', 'C', 'D']
print("DFS:", graph.dfs('A'))  # ['A', 'B', 'D', 'C']
```

#### Java
```java
import java.util.*;

class Graph {
    private Map<String, List<String>> adjacencyList = new HashMap<>();
    
    public void addVertex(String vertex) {
        adjacencyList.putIfAbsent(vertex, new ArrayList<>());
    }
    
    public void addEdge(String v1, String v2) {
        adjacencyList.get(v1).add(v2);
        adjacencyList.get(v2).add(v1);
    }
    
    public List<String> bfs(String start) {
        Set<String> visited = new HashSet<>();
        Queue<String> queue = new LinkedList<>();
        List<String> result = new ArrayList<>();
        queue.add(start);
        visited.add(start);
        
        while (!queue.isEmpty()) {
            String vertex = queue.poll();
            result.add(vertex);
            
            for (String neighbor : adjacencyList.get(vertex)) {
                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.add(neighbor);
                }
            }
        }
        return result;
    }
    
    public List<String> dfs(String start) {
        Set<String> visited = new HashSet<>();
        List<String> result = new ArrayList<>();
        dfsHelper(start, visited, result);
        return result;
    }
    
    private void dfsHelper(String vertex, Set<String> visited, List<String> result) {
        visited.add(vertex);
        result.add(vertex);
        
        for (String neighbor : adjacencyList.get(vertex)) {
            if (!visited.contains(neighbor)) {
                dfsHelper(neighbor, visited, result);
            }
        }
    }
}

// Uso
Graph graph = new Graph();
graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");
graph.addVertex("D");
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");

System.out.println("BFS: " + graph.bfs("A"));  // [A, B, C, D]
System.out.println("DFS: " + graph.dfs("A"));  // [A, B, D, C]
```

#### C#
```csharp
using System;
using System.Collections.Generic;
using System.Linq;

class Graph {
    private Dictionary<string, List<string>> adjacencyList = new Dictionary<string, List<string>>();
    
    public void AddVertex(string vertex) {
        if (!adjacencyList.ContainsKey(vertex)) {
            adjacencyList[vertex] = new List<string>();
        }
    }
    
    public void AddEdge(string v1, string v2) {
        adjacencyList[v1].Add(v2);
        adjacencyList[v2].Add(v1);
    }
    
    public List<string> BFS(string start) {
        HashSet<string> visited = new HashSet<string>();
        Queue<string> queue = new Queue<string>();
        List<string> result = new List<string>();
        queue.Enqueue(start);
        visited.Add(start);
        
        while (queue.Count > 0) {
            string vertex = queue.Dequeue();
            result.Add(vertex);
            
            foreach (string neighbor in adjacencyList[vertex]) {
                if (!visited.Contains(neighbor)) {
                    visited.Add(neighbor);
                    queue.Enqueue(neighbor);
                }
            }
        }
        return result;
    }
    
    public List<string> DFS(string start) {
        HashSet<string> visited = new HashSet<string>();
        List<string> result = new List<string>();
        DFSHelper(start, visited, result);
        return result;
    }
    
    private void DFSHelper(string vertex, HashSet<string> visited, List<string> result) {
        visited.Add(vertex);
        result.Add(vertex);
        
        foreach (string neighbor in adjacencyList[vertex]) {
            if (!visited.Contains(neighbor)) {
                DFSHelper(neighbor, visited, result);
            }
        }
    }
}

// Uso
Graph graph = new Graph();
graph.AddVertex("A");
graph.AddVertex("B");
graph.AddVertex("C");
graph.AddVertex("D");
graph.AddEdge("A", "B");
graph.AddEdge("A", "C");
graph.AddEdge("B", "D");

Console.WriteLine("BFS: " + string.Join(", ", graph.BFS("A")));   // A, B, C, D
Console.WriteLine("DFS: " + string.Join(", ", graph.DFS("A")));   // A, B, D, C
```

---

## 6️⃣ Hash Tables

### 📌 Definição
Estrutura que mapeia chaves para valores usando uma função de hash. Oferece acesso extremamente rápido aos dados.

### ⏱️ Complexidade de Operações
| Operação | Médio | Pior |
|----------|-------|------|
| Inserção | O(1) | O(n) |
| Busca | O(1) | O(n) |
| Remoção | O(1) | O(n) |

### 💡 Aplicações
- Caches
- Índices de banco de dados
- Dicionários
- Contadores de frequência
- Memoização

### 🔗 Algoritmos Relacionados
- Resolução de colisões
- Hashing perfei
- Bloom filters

### 💻 Implementações

#### JavaScript
```javascript
// Usando object ou Map
const hashTable = {};
hashTable['chave1'] = 'valor1';
hashTable['chave2'] = 'valor2';

console.log(hashTable['chave1']);  // valor1
delete hashTable['chave2'];
console.log(hashTable);             // { chave1: 'valor1' }

// Ou com Map
const map = new Map();
map.set('chave1', 'valor1');
map.set('chave2', 'valor2');

console.log(map.get('chave1'));     // valor1
map.delete('chave2');
console.log(map);                   // Map(1) { 'chave1' => 'valor1' }
```

#### Python
```python
# Dicionário nativo
hash_table = {}
hash_table['chave1'] = 'valor1'
hash_table['chave2'] = 'valor2'

print(hash_table['chave1'])  # valor1
del hash_table['chave2']
print(hash_table)             # {'chave1': 'valor1'}

# Verificar existência
print('chave1' in hash_table)  # True
```

#### Java
```java
import java.util.HashMap;
import java.util.Map;

Map<String, String> hashTable = new HashMap<>();

// Inserção
hashTable.put("chave1", "valor1");
hashTable.put("chave2", "valor2");

// Busca
System.out.println(hashTable.get("chave1")); // valor1

// Remoção
hashTable.remove("chave2");

// Iteração
for (Map.Entry<String, String> entry : hashTable.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}
```

#### C#
```csharp
using System;
using System.Collections.Generic;

Dictionary<string, string> hashTable = new Dictionary<string, string>();

// Inserção
hashTable["chave1"] = "valor1";
hashTable["chave2"] = "valor2";

// Busca
Console.WriteLine(hashTable["chave1"]); // valor1

// Remoção
hashTable.Remove("chave2");

// Iteração
foreach (var kvp in hashTable) {
    Console.WriteLine($"{kvp.Key}: {kvp.Value}");
}
```

---

## 7️⃣ Heaps

### 📌 Definição
Árvore binária completa usada em filas de prioridade. Mantém sempre o elemento máximo ou mínimo no topo.

### ⏱️ Complexidade de Operações
| Operação | Complexidade |
|----------|-------------|
| Insert | O(log n) |
| Extract Min/Max | O(log n) |
| Peek Min/Max | O(1) |

### 📦 Tipos
- **Max Heap**: Pai ≥ Filhos
- **Min Heap**: Pai ≤ Filhos

### 💡 Aplicações
- Filas de prioridade
- Algoritmo de Dijkstra
- Heapsort
- Simulação de eventos

### 🔗 Algoritmos Relacionados
- Heapsort: O(n log n)
- Priority Queue

### 💻 Implementações

#### JavaScript
```javascript
class MinHeap {
  constructor() {
    this.heap = [];
  }
  
  parent(i) { return Math.floor((i - 1) / 2); }
  left(i) { return 2 * i + 1; }
  right(i) { return 2 * i + 2; }
  
  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }
  
  insert(value) {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }
  
  bubbleUp(i) {
    while (i > 0 && this.heap[this.parent(i)] > this.heap[i]) {
      this.swap(i, this.parent(i));
      i = this.parent(i);
    }
  }
  
  extractMin() {
    if (this.heap.length === 0) return null;
    const min = this.heap[0];
    this.heap[0] = this.heap[this.heap.length - 1];
    this.heap.pop();
    this.bubbleDown(0);
    return min;
  }
  
  bubbleDown(i) {
    while (true) {
      let smallest = i;
      if (this.left(i) < this.heap.length && this.heap[this.left(i)] < this.heap[smallest]) {
        smallest = this.left(i);
      }
      if (this.right(i) < this.heap.length && this.heap[this.right(i)] < this.heap[smallest]) {
        smallest = this.right(i);
      }
      if (smallest === i) break;
      this.swap(i, smallest);
      i = smallest;
    }
  }
}

// Uso
const heap = new MinHeap();
heap.insert(5);
heap.insert(3);
heap.insert(7);
heap.insert(1);
console.log(heap.extractMin()); // 1
console.log(heap.extractMin()); // 3
```

#### Python
```python
import heapq

# Python fornece heapq - implementação de Min Heap
heap = []

# Inserção
heapq.heappush(heap, 5)
heapq.heappush(heap, 3)
heapq.heappush(heap, 7)
heapq.heappush(heap, 1)

print(f"Heap: {heap}")

# Extração do mínimo
print(heapq.heappop(heap))  # 1
print(heapq.heappop(heap))  # 3
print(f"Heap após: {heap}")
```

#### Java
```java
import java.util.PriorityQueue;

PriorityQueue<Integer> heap = new PriorityQueue<>();

// Inserção
heap.offer(5);
heap.offer(3);
heap.offer(7);
heap.offer(1);

// Extração
System.out.println(heap.poll()); // 1
System.out.println(heap.poll()); // 3
System.out.println("Heap: " + heap);
```

#### C#
```csharp
using System;
using System.Collections.Generic;

// C# não possui Heap nativo, usar SortedSet
SortedSet<int> heap = new SortedSet<int>();

// Inserção
heap.Add(5);
heap.Add(3);
heap.Add(7);
heap.Add(1);

// Obter mínimo
Console.WriteLine(heap.Min); // 1
heap.Remove(1);
Console.WriteLine(heap.Min); // 3
```

---

## 🎯 Exercícios Práticos

### Nível 1 - Básico

**Pilhas**
1. Implemente uma pilha com operações push, pop e peek
2. Crie uma função que verifica se uma string de parênteses está balanceada
3. Implemente uma calculadora que avalia expressões pós-fixas

**Filas**
1. Implemente uma fila simples com enqueue e dequeue
2. Crie uma simulação de fila de banco
3. Implemente uma fila circular

**Listas Ligadas**
1. Implemente uma lista ligada com append, prepend e delete
2. Crie uma função que inverte uma lista ligada
3. Implemente busca em lista ligada

### Nível 2 - Intermediário

**Árvores**
1. Implemente uma árvore binária de busca completa
2. Crie travessias (In-ordem, Pré-ordem, Pós-ordem)
3. Implemente busca binária em uma árvore

**Grafos**
1. Implemente BFS e DFS em um grafo
2. Crie um algoritmo para encontrar o caminho mais curto
3. Implemente detecção de ciclos

**Hash Tables**
1. Crie um contador de frequência de caracteres
2. Implemente um cache LRU (Least Recently Used)
3. Encontre pares de números que somam um alvo

### Nível 3 - Avançado

1. Implemente Dijkstra para caminhos mínimos
2. Crie um Heap e implemente Heapsort
3. Implemente Kruskal para árvore geradora mínima
4. Crie uma estrutura AVL auto-balanceada

---

## 📚 Recursos Adicionais

### Visualizações
- [VisuAlgo](https://visualgo.net/): Visualizar algoritmos em ação
- [Data Structure Visualizations](https://www.cs.usfca.edu/~galles/visualization/): Ferramentas interativas

### Leitura Recomendada
- "Introduction to Algorithms" (Cormen et al.)
- "Data Structures and Algorithms Made Easy" (Narasimha Karumanchi)

### Plataformas de Prática
- LeetCode
- HackerRank
- CodeSignal
- GeeksforGeeks

---

**Próximos Passos**: Implemente os exercícios acima e estude análise de complexidade em profundidade!



# 🎓 2º Semestre – Superfaculdade AreaTIOmnitech Estruturas de Dados e Algoritmos I


Estruturas de dados organizam informações para acesso e manipulação eficientes, enquanto algoritmos definem os passos para processá-las. Esta seção apresenta as principais estruturas de dados, suas operações, complexidades computacionais (Big-O), aplicações práticas e algoritmos relacionados.

---

## 📚 Índice de Estruturas

1. **Pilhas (Stack)** - LIFO
2. **Filas (Queue)** - FIFO
3. **Listas Ligadas (Linked List)**
4. **Árvores (Trees)**
5. **Grafos (Graphs)**
6. **Hash Tables (Tabelas de Hash)**
7. **Heaps (Montes)**

---

Listas Ligadas:

Definição: Sequência de nós, cada um com um valor e um ponteiro para o próximo nó, permitindo inserção e remoção dinâmica.
Operações:
Inserção: O(1) no início, O(n) no fim ou em posição específica.
Remoção: O(1) no início, O(n) em outras posições.
Busca e travessia: O(n).


Tipos: Simples (unidirecional), duplamente ligada (bidirecional), circular.
Aplicações: Gerenciamento de memória em sistemas operacionais, listas dinâmicas em editores de texto, histórico de navegação.
Algoritmos Relacionados: Busca linear (O(n)), inversão de lista, detecção de ciclos.
Vantagem: Flexibilidade para redimensionamento dinâmico. Limitação: Acesso sequencial lento comparado a arrays (O(1) para acesso direto).


Filas:

Definição: Estrutura FIFO (First In, First Out), onde o primeiro elemento inserido é o primeiro a ser removido, como uma fila de banco.
Operações:
enqueue (inserir): O(1).
dequeue (remover): O(1).
Consulta ao início: O(1).


Tipos: Simples, circular (economiza espaço), de prioridade (baseada em heaps).
Aplicações: Escalonamento de processos em sistemas operacionais, filas de impressão, buffers em streaming.
Algoritmos Relacionados: Simulação de processos em tempo real, escalonamento round-robin.
Vantagem: Ideal para processamento ordenado. Limitação: Não suporta acesso aleatório ou busca rápida.


Pilhas:

Definição: Estrutura LIFO (Last In, First Out), onde o último elemento inserido é o primeiro a ser removido, como uma pilha de pratos.
Operações:
push (inserir): O(1).
pop (remover): O(1).
Consulta ao topo: O(1).


Aplicações: Funções recursivas (pilha de chamadas), desfazer ações (undo) em editores, avaliação de expressões (ex.: calculadoras).
Algoritmos Relacionados: Avaliação de expressões pós-fixas, verificação de parênteses balanceados.
Vantagem: Simplicidade e eficiência para operações no topo. Limitação: Apenas acesso ao último elemento.


Árvores:

Definição: Estruturas hierárquicas com nós conectados, onde cada nó tem até dois filhos (em árvores binárias), usadas para organização e busca.
Operações:
Inserção, busca, remoção: O(log n) em árvores balanceadas, O(n) no pior caso (desbalanceadas).
Travessia: In-ordem, pré-ordem, pós-ordem (O(n)).


Tipos: Binárias de busca, AVL (autobalanceadas), B-Trees (bancos de dados).
Aplicações: Sistemas de arquivos, índices de bancos de dados, árvores de sintaxe em compiladores.
Algoritmos Relacionados: Busca binária (O(log n)), travessia (DFS), balanceamento de árvores.
Vantagem: Buscas e ordenação eficientes em dados hierárquicos. Limitação: Complexidade para manter balanceamento.


Grafos:

Definição: Conjunto de nós (vértices) conectados por arestas, representando relações complexas, como redes sociais ou mapas.
Operações:
Adição de nós/arestas: O(1).
Busca: O(V + E) com BFS (Busca em Largura) ou DFS (Busca em Profundidade).
Caminhos mínimos: O(V log V) com Dijkstra (grafos ponderados).


Tipos: Direcionados, não direcionados, ponderados, não ponderados.
Aplicações: Roteamento em GPS, recomendação em redes sociais, análise de redes de comunicação.
Algoritmos Relacionados: BFS, DFS, Dijkstra, Kruskal (árvore geradora mínima).
Vantagem: Modela relações complexas. Limitação: Alto custo computacional para grafos grandes.


Hash Tables:

Definição: Mapeamento chave-valor usando uma função de hash para indexação rápida.
Operações:
Inserção, busca, remoção: O(1) médio, O(n) no pior caso (colisões).


Aplicações: Cache de sistemas, indexação em bancos de dados, dicionários em linguagens como Python.
Algoritmos Relacionados: Resolução de colisões (encadeamento, sondagem linear), hash functions.
Vantagem: Acesso extremamente rápido. Limitação: Colisões podem degradar desempenho; requer boa função de hash.


Heaps:

Definição: Árvores binárias especiais (máximo ou mínimo) usadas para filas de prioridade, onde o pai é sempre maior/menor que os filhos.
Operações:
Inserção, remoção do máximo/mínimo: O(log n).
Consulta ao topo: O(1).


Aplicações: Escalonadores de tarefas, algoritmos de ordenação (heapsort), filas de prioridade em Dijkstra.
Algoritmos Relacionados: Heapsort (O(n log n)), construção de heap (O(n)).
Vantagem: Eficiência em gerenciamento de prioridades. Limitação: Não suporta buscas gerais ou travessias complexas.





Exemplos
##
JavaScript (Pilha)
let stack = [];
stack.push(1); // Empilhar
stack.push(2);
console.log(stack.pop()); // Desempilhar: 2
console.log(stack); // [1]

##
TypeScript (Fila)
class Fila<T> {
  private items: T[] = [];
  enqueue(item: T) { this.items.push(item); }
  dequeue(): T | undefined { return this.items.shift(); }
}
const fila = new Fila<number>();
fila.enqueue(1);
fila.enqueue(2);
console.log(fila.dequeue()); // Saída: 1

##
C# (Lista Ligada Simples)
using System;

class No {
    public int Valor { get; set; }
    public No Proximo { get; set; }
    public No(int valor) { Valor = valor; }
}

class ListaLigada {
    private No cabeca;
    public void Adicionar(int valor) {
        No novo = new No(valor);
        if (cabeca == null) cabeca = novo;
        else {
            No atual = cabeca;
            while (atual.Proximo != null) atual = atual.Proximo;
            atual.Proximo = novo;
        }
    }
    public void Imprimir() {
        No atual = cabeca;
        while (atual != null) {
            Console.Write(atual.Valor + " ");
            atual = atual.Proximo;
        }
    }
}

class Program {
    static void Main() {
        ListaLigada lista = new ListaLigada();
        lista.Adicionar(1);
        lista.Adicionar(2);
        lista.Imprimir(); // Saída: 1 2
    }
}

##
Python (Hash Table - Dicionário)
hash_table = {}
hash_table["chave1"] = "valor1"
hash_table["chave2"] = "valor2"
print(hash_table["chave1"]) # Saída: valor1
del hash_table["chave2"]
print(hash_table) # Saída: {'chave1': 'valor1'}

##
Java (Árvore Binária Simples)
class No {
    int valor;
    No esquerda, direita;
    No(int valor) {
        this.valor = valor;
        esquerda = direita = null;
    }
}

class ArvoreBinaria {
    No raiz;
    void inserir(int valor) {
        raiz = inserirRec(raiz, valor);
    }
    No inserirRec(No raiz, int valor) {
        if (raiz == null) return new No(valor);
        if (valor < raiz.valor) raiz.esquerda = inserirRec(raiz.esquerda, valor);
        else if (valor > raiz.valor) raiz.direita = inserirRec(raiz.direita, valor);
        return raiz;
    }
    void imprimirEmOrdem(No no) {
        if (no != null) {
            imprimirEmOrdem(no.esquerda);
            System.out.print(no.valor + " ");
            imprimirEmOrdem(no.direita);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        ArvoreBinaria arvore = new ArvoreBinaria();
        arvore.inserir(10);
        arvore.inserir(5);
        arvore.inserir(15);
        arvore.imprimirEmOrdem(arvore.raiz); // Saída: 5 10 15
    }
}

##
C (Fila com Lista Ligada)
#include <stdio.h>
#include <stdlib.h>

typedef struct No {
    int valor;
    struct No* proximo;
} No;

typedef struct {
    No* frente;
    No* tras;
} Fila;

void enqueue(Fila* fila, int valor) {
    No* novo = (No*)malloc(sizeof(No));
    novo->valor = valor;
    novo->proximo = NULL;
    if (fila->tras == NULL) {
        fila->frente = fila->tras = novo;
    } else {
        fila->tras->proximo = novo;
        fila->tras = novo;
    }
}

int dequeue(Fila* fila) {
    if (fila->frente == NULL) return -1;
    No* temp = fila->frente;
    int valor = temp->valor;
    fila->frente = fila->frente->proximo;
    if (fila->frente == NULL) fila->tras = NULL;
    free(temp);
    return valor;
}

int main() {
    Fila fila = {NULL, NULL};
    enqueue(&fila, 1);
    enqueue(&fila, 2);
    printf("%d\n", dequeue(&fila)); // Saída: 1
    return 0;
}

Mini Exercícios Estruturas de Dados

Implemente uma pilha que suporta push e pop em uma das linguagens acima.
Crie uma fila com operações enqueue e dequeue.
Construa uma lista ligada com métodos para adicionar e imprimir elementos.


Mini Exercícios Teóricos

Explique a diferença entre uma pilha e uma fila, dando um exemplo de uso para cada.
Por que uma árvore binária de busca é mais eficiente para buscas do que uma lista ligada? Explique a complexidade.
Descreva um cenário onde uma Hash Table seria preferível a uma árvore binária, e outro onde a árvore seria melhor.
Como o algoritmo de Busca em Largura (BFS) pode ser usado em um grafo para encontrar o caminho mais curto em um mapa?

