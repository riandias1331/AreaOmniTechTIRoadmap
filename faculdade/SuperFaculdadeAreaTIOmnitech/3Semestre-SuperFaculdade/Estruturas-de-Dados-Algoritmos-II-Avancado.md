# 3º Semestre – Superfaculdade AreaTIOmnitech - Estruturas de Dados e Algoritmos II 

---

## 📖 Introdução

Este material aprofunda conceitos de estruturas de dados e algoritmos, apresentando técnicas avançadas para resolver problemas complexos. Você aprenderá:

- **Estruturas Avançadas**: Árvores balanceadas, Tries, Grafos
- **Algoritmos Eficientes**: Ordenação, busca, otimização
- **Técnicas de Projeto**: Divisão e Conquista, Programação Dinâmica, Algoritmos Gulosos
- **Implementações em**: JavaScript, Python, Java e C#

---

## 📚 Índice

1. [Árvores Balanceadas](#árvores-balanceadas)
2. [Tries](#tries)
3. [Grafos Avançados](#grafos-avançados)
4. [Algoritmos de Ordenação Avançados](#algoritmos-de-ordenação-avançados)
5. [Técnicas de Projeto](#técnicas-de-projeto)
6. [Exercícios e Desafios](#exercícios-e-desafios)

---

## 🌳 Árvores Balanceadas

### 📌 Conceito

Árvores binárias que mantêm **balanceamento** para garantir operações eficientes O(log n). Em árvores desbalanceadas, o pior caso é O(n).

### 📦 Tipos Principais

| Tipo | Balanceamento | Operações | Uso |
|------|---------------|-----------|-----|
| **AVL** | Altura difere ≤ 1 | O(log n) | Busca pura |
| **Rubro-Negra** | Cores (vermelho/preto) | O(log n) | Java TreeMap, C++ map |
| **B-Tree** | Multi-nível | O(log n) | Bancos de dados |

### ⏱️ Complexidade

| Operação | Complexidade |
|----------|-------------|
| Inserção | O(log n) |
| Busca | O(log n) |
| Remoção | O(log n) |
| Travessia | O(n) |

### 💻 Implementações

#### JavaScript - Árvore AVL Simples
```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AVLTree {
  constructor() {
    this.root = null;
  }
  
  getHeight(node) {
    return node ? node.height : 0;
  }
  
  getBalance(node) {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }
  
  rotateRight(y) {
    const x = y.left;
    const T2 = x.right;
    
    x.right = y;
    y.left = T2;
    
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    
    return x;
  }
  
  rotateLeft(x) {
    const y = x.right;
    const T2 = y.left;
    
    y.left = x;
    x.right = T2;
    
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    
    return y;
  }
  
  insert(value) {
    this.root = this._insertNode(this.root, value);
  }
  
  _insertNode(node, value) {
    if (!node) return new Node(value);
    
    if (value < node.value) {
      node.left = this._insertNode(node.left, value);
    } else if (value > node.value) {
      node.right = this._insertNode(node.right, value);
    } else {
      return node; // Duplicado
    }
    
    node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    const balance = this.getBalance(node);
    
    // Caso Left-Left
    if (balance > 1 && value < node.left.value) {
      return this.rotateRight(node);
    }
    
    // Caso Right-Right
    if (balance < -1 && value > node.right.value) {
      return this.rotateLeft(node);
    }
    
    // Caso Left-Right
    if (balance > 1 && value > node.left.value) {
      node.left = this.rotateLeft(node.left);
      return this.rotateRight(node);
    }
    
    // Caso Right-Left
    if (balance < -1 && value < node.right.value) {
      node.right = this.rotateRight(node.right);
      return this.rotateLeft(node);
    }
    
    return node;
  }
  
  search(value, node = this.root) {
    if (!node) return false;
    if (value === node.value) return true;
    if (value < node.value) return this.search(value, node.left);
    return this.search(value, node.right);
  }
  
  inOrder(node = this.root, result = []) {
    if (node) {
      this.inOrder(node.left, result);
      result.push(node.value);
      this.inOrder(node.right, result);
    }
    return result;
  }
}

// Uso
const avl = new AVLTree();
[10, 5, 15, 3, 7, 12].forEach(v => avl.insert(v));
console.log("In-Order:", avl.inOrder()); // [3, 5, 7, 10, 12, 15]
console.log("Search 7:", avl.search(7)); // true
```

#### Python - Árvore AVL
```python
class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 1

class AVLTree:
    def __init__(self):
        self.root = None
    
    def get_height(self, node):
        return node.height if node else 0
    
    def get_balance(self, node):
        return self.get_height(node.left) - self.get_height(node.right) if node else 0
    
    def rotate_right(self, y):
        x = y.left
        T2 = x.right
        
        x.right = y
        y.left = T2
        
        y.height = max(self.get_height(y.left), self.get_height(y.right)) + 1
        x.height = max(self.get_height(x.left), self.get_height(x.right)) + 1
        
        return x
    
    def rotate_left(self, x):
        y = x.right
        T2 = y.left
        
        y.left = x
        x.right = T2
        
        x.height = max(self.get_height(x.left), self.get_height(x.right)) + 1
        y.height = max(self.get_height(y.left), self.get_height(y.right)) + 1
        
        return y
    
    def insert(self, value):
        self.root = self._insert_node(self.root, value)
    
    def _insert_node(self, node, value):
        if not node:
            return Node(value)
        
        if value < node.value:
            node.left = self._insert_node(node.left, value)
        elif value > node.value:
            node.right = self._insert_node(node.right, value)
        else:
            return node  # Duplicado
        
        node.height = max(self.get_height(node.left), self.get_height(node.right)) + 1
        balance = self.get_balance(node)
        
        # Caso Left-Left
        if balance > 1 and value < node.left.value:
            return self.rotate_right(node)
        
        # Caso Right-Right
        if balance < -1 and value > node.right.value:
            return self.rotate_left(node)
        
        # Caso Left-Right
        if balance > 1 and value > node.left.value:
            node.left = self.rotate_left(node.left)
            return self.rotate_right(node)
        
        # Caso Right-Left
        if balance < -1 and value < node.right.value:
            node.right = self.rotate_right(node.right)
            return self.rotate_left(node)
        
        return node
    
    def search(self, value, node=None):
        if node is None:
            node = self.root
        if not node:
            return False
        if value == node.value:
            return True
        if value < node.value:
            return self.search(value, node.left)
        return self.search(value, node.right)
    
    def in_order(self, node=None, result=None):
        if result is None:
            result = []
        if node is None:
            node = self.root
        if node:
            self.in_order(node.left, result)
            result.append(node.value)
            self.in_order(node.right, result)
        return result

# Uso
avl = AVLTree()
for v in [10, 5, 15, 3, 7, 12]:
    avl.insert(v)
print("In-Order:", avl.in_order())  # [3, 5, 7, 10, 12, 15]
print("Search 7:", avl.search(7))    # True
```

#### Java - Árvore AVL
```java
class Node {
    int value;
    Node left, right;
    int height;
    
    Node(int value) {
        this.value = value;
        this.height = 1;
    }
}

class AVLTree {
    private Node root;
    
    public int getHeight(Node node) {
        return node == null ? 0 : node.height;
    }
    
    public int getBalance(Node node) {
        return node == null ? 0 : getHeight(node.left) - getHeight(node.right);
    }
    
    public Node rotateRight(Node y) {
        Node x = y.left;
        Node T2 = x.right;
        
        x.right = y;
        y.left = T2;
        
        y.height = Math.max(getHeight(y.left), getHeight(y.right)) + 1;
        x.height = Math.max(getHeight(x.left), getHeight(x.right)) + 1;
        
        return x;
    }
    
    public Node rotateLeft(Node x) {
        Node y = x.right;
        Node T2 = y.left;
        
        y.left = x;
        x.right = T2;
        
        x.height = Math.max(getHeight(x.left), getHeight(x.right)) + 1;
        y.height = Math.max(getHeight(y.left), getHeight(y.right)) + 1;
        
        return y;
    }
    
    public void insert(int value) {
        root = insertNode(root, value);
    }
    
    private Node insertNode(Node node, int value) {
        if (node == null) return new Node(value);
        
        if (value < node.value) {
            node.left = insertNode(node.left, value);
        } else if (value > node.value) {
            node.right = insertNode(node.right, value);
        } else {
            return node;
        }
        
        node.height = Math.max(getHeight(node.left), getHeight(node.right)) + 1;
        int balance = getBalance(node);
        
        // Left-Left
        if (balance > 1 && value < node.left.value) {
            return rotateRight(node);
        }
        
        // Right-Right
        if (balance < -1 && value > node.right.value) {
            return rotateLeft(node);
        }
        
        // Left-Right
        if (balance > 1 && value > node.left.value) {
            node.left = rotateLeft(node.left);
            return rotateRight(node);
        }
        
        // Right-Left
        if (balance < -1 && value < node.right.value) {
            node.right = rotateRight(node.right);
            return rotateLeft(node);
        }
        
        return node;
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

public class Main {
    public static void main(String[] args) {
        AVLTree avl = new AVLTree();
        int[] values = {10, 5, 15, 3, 7, 12};
        for (int v : values) {
            avl.insert(v);
        }
        System.out.print("In-Order: ");
        avl.inOrder(avl.root); // 3 5 7 10 12 15
        System.out.println();
        System.out.println("Search 7: " + avl.search(7)); // true
    }
}
```

#### C# - Árvore AVL
```csharp
using System;

class Node {
    public int Value { get; set; }
    public Node Left { get; set; }
    public Node Right { get; set; }
    public int Height { get; set; }
    
    public Node(int value) {
        Value = value;
        Height = 1;
    }
}

class AVLTree {
    private Node root;
    
    public int GetHeight(Node node) {
        return node == null ? 0 : node.Height;
    }
    
    public int GetBalance(Node node) {
        return node == null ? 0 : GetHeight(node.Left) - GetHeight(node.Right);
    }
    
    public Node RotateRight(Node y) {
        Node x = y.Left;
        Node T2 = x.Right;
        
        x.Right = y;
        y.Left = T2;
        
        y.Height = Math.Max(GetHeight(y.Left), GetHeight(y.Right)) + 1;
        x.Height = Math.Max(GetHeight(x.Left), GetHeight(x.Right)) + 1;
        
        return x;
    }
    
    public Node RotateLeft(Node x) {
        Node y = x.Right;
        Node T2 = y.Left;
        
        y.Left = x;
        x.Right = T2;
        
        x.Height = Math.Max(GetHeight(x.Left), GetHeight(x.Right)) + 1;
        y.Height = Math.Max(GetHeight(y.Left), GetHeight(y.Right)) + 1;
        
        return y;
    }
    
    public void Insert(int value) {
        root = InsertNode(root, value);
    }
    
    private Node InsertNode(Node node, int value) {
        if (node == null) return new Node(value);
        
        if (value < node.Value) {
            node.Left = InsertNode(node.Left, value);
        } else if (value > node.Value) {
            node.Right = InsertNode(node.Right, value);
        } else {
            return node;
        }
        
        node.Height = Math.Max(GetHeight(node.Left), GetHeight(node.Right)) + 1;
        int balance = GetBalance(node);
        
        if (balance > 1 && value < node.Left.Value) {
            return RotateRight(node);
        }
        
        if (balance < -1 && value > node.Right.Value) {
            return RotateLeft(node);
        }
        
        if (balance > 1 && value > node.Left.Value) {
            node.Left = RotateLeft(node.Left);
            return RotateRight(node);
        }
        
        if (balance < -1 && value < node.Right.Value) {
            node.Right = RotateRight(node.Right);
            return RotateLeft(node);
        }
        
        return node;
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

class Program {
    static void Main() {
        AVLTree avl = new AVLTree();
        int[] values = {10, 5, 15, 3, 7, 12};
        foreach (int v in values) {
            avl.Insert(v);
        }
        Console.Write("In-Order: ");
        avl.InOrder(avl.root); // 3 5 7 10 12 15
        Console.WriteLine();
        Console.WriteLine("Search 7: " + avl.Search(7)); // true
    }
}
```

---

## 🌲 Tries

### 📌 Conceito

Árvore especializada para armazenar **strings**, onde cada nó representa um caractere. Otimizada para buscas lexicográficas e autocompletar.

### ⏱️ Complexidade

| Operação | Complexidade |
|----------|-------------|
| Inserção | O(m) - m = tamanho da palavra |
| Busca | O(m) |
| Busca por prefixo | O(p) - p = tamanho do prefixo |

### 💡 Aplicações
- Autocompletar em Google/IDE
- Corretores ortográficos
- Dicionários
- IP routing

### 💻 Implementações

#### JavaScript - Trie
```javascript
class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }
  
  insert(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEndOfWord = true;
  }
  
  search(word) {
    let node = this.root;
    for (let char of word) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return node.isEndOfWord;
  }
  
  startsWith(prefix) {
    let node = this.root;
    for (let char of prefix) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return true;
  }
  
  autoComplete(prefix) {
    let node = this.root;
    for (let char of prefix) {
      if (!node.children[char]) return [];
      node = node.children[char];
    }
    return this._getWords(node, prefix);
  }
  
  _getWords(node, prefix) {
    let words = [];
    if (node.isEndOfWord) words.push(prefix);
    
    for (let char in node.children) {
      words = words.concat(this._getWords(node.children[char], prefix + char));
    }
    return words;
  }
}

// Uso
const trie = new Trie();
["cat", "car", "card", "care", "careful", "can", "dog"].forEach(w => trie.insert(w));

console.log("Search 'cat':", trie.search("cat"));           // true
console.log("Search 'ca':", trie.search("ca"));             // false
console.log("Starts with 'car':", trie.startsWith("car"));  // true
console.log("Autocomplete 'car':", trie.autoComplete("car")); // [car, card, care, careful]
```

#### Python - Trie
```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end_of_word = True
    
    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end_of_word
    
    def starts_with(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True
    
    def auto_complete(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return []
            node = node.children[char]
        return self._get_words(node, prefix)
    
    def _get_words(self, node, prefix):
        words = []
        if node.is_end_of_word:
            words.append(prefix)
        
        for char in node.children:
            words.extend(self._get_words(node.children[char], prefix + char))
        return words

# Uso
trie = Trie()
words = ["cat", "car", "card", "care", "careful", "can", "dog"]
for w in words:
    trie.insert(w)

print("Search 'cat':", trie.search("cat"))           # True
print("Search 'ca':", trie.search("ca"))             # False
print("Starts with 'car':", trie.starts_with("car")) # True
print("Autocomplete 'car':", trie.auto_complete("car")) # ['car', 'card', 'care', 'careful']
```

#### Java - Trie
```java
class TrieNode {
    java.util.Map<Character, TrieNode> children = new java.util.HashMap<>();
    boolean isEndOfWord = false;
}

class Trie {
    private TrieNode root;
    
    public Trie() {
        root = new TrieNode();
    }
    
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            node.children.putIfAbsent(c, new TrieNode());
            node = node.children.get(c);
        }
        node.isEndOfWord = true;
    }
    
    public boolean search(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            if (!node.children.containsKey(c)) return false;
            node = node.children.get(c);
        }
        return node.isEndOfWord;
    }
    
    public boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char c : prefix.toCharArray()) {
            if (!node.children.containsKey(c)) return false;
            node = node.children.get(c);
        }
        return true;
    }
    
    public java.util.List<String> autoComplete(String prefix) {
        TrieNode node = root;
        for (char c : prefix.toCharArray()) {
            if (!node.children.containsKey(c)) return new java.util.ArrayList<>();
            node = node.children.get(c);
        }
        return getWords(node, prefix);
    }
    
    private java.util.List<String> getWords(TrieNode node, String prefix) {
        java.util.List<String> words = new java.util.ArrayList<>();
        if (node.isEndOfWord) words.add(prefix);
        
        for (char c : node.children.keySet()) {
            words.addAll(getWords(node.children.get(c), prefix + c));
        }
        return words;
    }
}

public class Main {
    public static void main(String[] args) {
        Trie trie = new Trie();
        String[] words = {"cat", "car", "card", "care", "careful", "can", "dog"};
        for (String w : words) trie.insert(w);
        
        System.out.println("Search 'cat': " + trie.search("cat"));           // true
        System.out.println("Search 'ca': " + trie.search("ca"));             // false
        System.out.println("Starts with 'car': " + trie.startsWith("car"));  // true
        System.out.println("Autocomplete 'car': " + trie.autoComplete("car")); // [car, card, care, careful]
    }
}
```

#### C# - Trie
```csharp
using System;
using System.Collections.Generic;

class TrieNode {
    public Dictionary<char, TrieNode> Children { get; set; } = new Dictionary<char, TrieNode>();
    public bool IsEndOfWord { get; set; } = false;
}

class Trie {
    private TrieNode root;
    
    public Trie() {
        root = new TrieNode();
    }
    
    public void Insert(string word) {
        TrieNode node = root;
        foreach (char c in word) {
            if (!node.Children.ContainsKey(c)) {
                node.Children[c] = new TrieNode();
            }
            node = node.Children[c];
        }
        node.IsEndOfWord = true;
    }
    
    public bool Search(string word) {
        TrieNode node = root;
        foreach (char c in word) {
            if (!node.Children.ContainsKey(c)) return false;
            node = node.Children[c];
        }
        return node.IsEndOfWord;
    }
    
    public bool StartsWith(string prefix) {
        TrieNode node = root;
        foreach (char c in prefix) {
            if (!node.Children.ContainsKey(c)) return false;
            node = node.Children[c];
        }
        return true;
    }
    
    public List<string> AutoComplete(string prefix) {
        TrieNode node = root;
        foreach (char c in prefix) {
            if (!node.Children.ContainsKey(c)) return new List<string>();
            node = node.Children[c];
        }
        return GetWords(node, prefix);
    }
    
    private List<string> GetWords(TrieNode node, string prefix) {
        List<string> words = new List<string>();
        if (node.IsEndOfWord) words.Add(prefix);
        
        foreach (char c in node.Children.Keys) {
            words.AddRange(GetWords(node.Children[c], prefix + c));
        }
        return words;
    }
}

class Program {
    static void Main() {
        Trie trie = new Trie();
        string[] words = {"cat", "car", "card", "care", "careful", "can", "dog"};
        foreach (string w in words) trie.Insert(w);
        
        Console.WriteLine("Search 'cat': " + trie.Search("cat"));           // true
        Console.WriteLine("Search 'ca': " + trie.Search("ca"));             // false
        Console.WriteLine("Starts with 'car': " + trie.StartsWith("car"));  // true
        Console.WriteLine("Autocomplete 'car': " + string.Join(", ", trie.AutoComplete("car"))); // car, card, care, careful
    }
}
```

---

## 🕸️ Grafos Avançados

### 📌 Conceito

Estruturas com vértices e arestas que modelam relações complexas. Grafos avançados usam algoritmos sofisticados para encontrar caminhos mínimos e árvores geradoras.

### ⏱️ Complexidade de Algoritmos

| Algoritmo | Complexidade | Caso de Uso |
|-----------|-------------|-----------|
| **BFS/DFS** | O(V + E) | Exploração básica |
| **Dijkstra** | O((V + E) log V) | Menor caminho, sem arestas negativas |
| **Bellman-Ford** | O(V × E) | Menor caminho, com arestas negativas |
| **Kruskal** | O(E log E) | Árvore geradora mínima |
| **Prim** | O(E log V) | Árvore geradora mínima |

### 💻 Implementações

#### JavaScript - Dijkstra
```javascript
class Graph {
  constructor(vertices) {
    this.vertices = vertices;
    this.adjacencyList = {};
    for (let i = 0; i < vertices; i++) {
      this.adjacencyList[i] = [];
    }
  }
  
  addEdge(u, v, weight) {
    this.adjacencyList[u].push({ node: v, weight });
    this.adjacencyList[v].push({ node: u, weight }); // Não direcionado
  }
  
  dijkstra(start) {
    const distances = {};
    const visited = new Set();
    const pq = []; // Fila de prioridade simulada
    
    for (let i = 0; i < this.vertices; i++) {
      distances[i] = Infinity;
    }
    distances[start] = 0;
    pq.push({ node: start, distance: 0 });
    
    while (pq.length > 0) {
      pq.sort((a, b) => a.distance - b.distance);
      const { node: u, distance: d } = pq.shift();
      
      if (visited.has(u)) continue;
      visited.add(u);
      
      for (let { node: v, weight } of this.adjacencyList[u]) {
        if (!visited.has(v) && distances[u] + weight < distances[v]) {
          distances[v] = distances[u] + weight;
          pq.push({ node: v, distance: distances[v] });
        }
      }
    }
    
    return distances;
  }
}

// Uso
const graph = new Graph(5);
graph.addEdge(0, 1, 4);
graph.addEdge(0, 2, 2);
graph.addEdge(1, 2, 1);
graph.addEdge(1, 3, 5);
graph.addEdge(2, 3, 8);
graph.addEdge(2, 4, 10);
graph.addEdge(3, 4, 2);

console.log("Dijkstra from 0:", graph.dijkstra(0)); 
// { 0: 0, 1: 3, 2: 2, 3: 8, 4: 10 }
```

#### Python - Dijkstra
```python
import heapq
from collections import defaultdict

class Graph:
    def __init__(self, vertices):
        self.vertices = vertices
        self.adjacency_list = defaultdict(list)
    
    def add_edge(self, u, v, weight):
        self.adjacency_list[u].append((v, weight))
        self.adjacency_list[v].append((u, weight))  # Não direcionado
    
    def dijkstra(self, start):
        distances = {i: float('inf') for i in range(self.vertices)}
        distances[start] = 0
        pq = [(0, start)]
        visited = set()
        
        while pq:
            d, u = heapq.heappop(pq)
            
            if u in visited:
                continue
            visited.add(u)
            
            for v, weight in self.adjacency_list[u]:
                if v not in visited and distances[u] + weight < distances[v]:
                    distances[v] = distances[u] + weight
                    heapq.heappush(pq, (distances[v], v))
        
        return distances

# Uso
graph = Graph(5)
graph.add_edge(0, 1, 4)
graph.add_edge(0, 2, 2)
graph.add_edge(1, 2, 1)
graph.add_edge(1, 3, 5)
graph.add_edge(2, 3, 8)
graph.add_edge(2, 4, 10)
graph.add_edge(3, 4, 2)

print("Dijkstra from 0:", graph.dijkstra(0))
# {0: 0, 1: 3, 2: 2, 3: 8, 4: 10}
```

#### Java - Dijkstra
```java
import java.util.*;

class Graph {
    private int vertices;
    private Map<Integer, List<Pair>> adjacencyList;
    
    static class Pair {
        int node, weight;
        Pair(int node, int weight) {
            this.node = node;
            this.weight = weight;
        }
    }
    
    public Graph(int vertices) {
        this.vertices = vertices;
        adjacencyList = new HashMap<>();
        for (int i = 0; i < vertices; i++) {
            adjacencyList.put(i, new ArrayList<>());
        }
    }
    
    public void addEdge(int u, int v, int weight) {
        adjacencyList.get(u).add(new Pair(v, weight));
        adjacencyList.get(v).add(new Pair(u, weight));
    }
    
    public Map<Integer, Integer> dijkstra(int start) {
        Map<Integer, Integer> distances = new HashMap<>();
        Set<Integer> visited = new HashSet<>();
        PriorityQueue<Pair> pq = new PriorityQueue<>((a, b) -> a.weight - b.weight);
        
        for (int i = 0; i < vertices; i++) {
            distances.put(i, Integer.MAX_VALUE);
        }
        distances.put(start, 0);
        pq.offer(new Pair(start, 0));
        
        while (!pq.isEmpty()) {
            Pair curr = pq.poll();
            int u = curr.node;
            
            if (visited.contains(u)) continue;
            visited.add(u);
            
            for (Pair edge : adjacencyList.get(u)) {
                int v = edge.node;
                int weight = edge.weight;
                if (!visited.contains(v) && distances.get(u) + weight < distances.get(v)) {
                    distances.put(v, distances.get(u) + weight);
                    pq.offer(new Pair(v, distances.get(v)));
                }
            }
        }
        
        return distances;
    }
}

public class Main {
    public static void main(String[] args) {
        Graph graph = new Graph(5);
        graph.addEdge(0, 1, 4);
        graph.addEdge(0, 2, 2);
        graph.addEdge(1, 2, 1);
        graph.addEdge(1, 3, 5);
        graph.addEdge(2, 3, 8);
        graph.addEdge(2, 4, 10);
        graph.addEdge(3, 4, 2);
        
        System.out.println("Dijkstra from 0: " + graph.dijkstra(0));
        // {0=0, 1=3, 2=2, 3=8, 4=10}
    }
}
```

#### C# - Dijkstra
```csharp
using System;
using System.Collections.Generic;
using System.Linq;

class Graph {
    private int vertices;
    private Dictionary<int, List<(int, int)>> adjacencyList;
    
    public Graph(int vertices) {
        this.vertices = vertices;
        adjacencyList = new Dictionary<int, List<(int, int)>>();
        for (int i = 0; i < vertices; i++) {
            adjacencyList[i] = new List<(int, int)>();
        }
    }
    
    public void AddEdge(int u, int v, int weight) {
        adjacencyList[u].Add((v, weight));
        adjacencyList[v].Add((u, weight));
    }
    
    public Dictionary<int, int> Dijkstra(int start) {
        var distances = new Dictionary<int, int>();
        var visited = new HashSet<int>();
        var pq = new List<(int node, int dist)>();
        
        for (int i = 0; i < vertices; i++) {
            distances[i] = int.MaxValue;
        }
        distances[start] = 0;
        pq.Add((start, 0));
        
        while (pq.Count > 0) {
            pq = pq.OrderBy(x => x.dist).ToList();
            var (u, d) = pq[0];
            pq.RemoveAt(0);
            
            if (visited.Contains(u)) continue;
            visited.Add(u);
            
            foreach (var (v, weight) in adjacencyList[u]) {
                if (!visited.Contains(v) && distances[u] + weight < distances[v]) {
                    distances[v] = distances[u] + weight;
                    pq.Add((v, distances[v]));
                }
            }
        }
        
        return distances;
    }
}

class Program {
    static void Main() {
        Graph graph = new Graph(5);
        graph.AddEdge(0, 1, 4);
        graph.AddEdge(0, 2, 2);
        graph.AddEdge(1, 2, 1);
        graph.AddEdge(1, 3, 5);
        graph.AddEdge(2, 3, 8);
        graph.AddEdge(2, 4, 10);
        graph.AddEdge(3, 4, 2);
        
        var result = graph.Dijkstra(0);
        Console.WriteLine("Dijkstra from 0: ");
        foreach (var kvp in result) {
            Console.WriteLine($"  {kvp.Key}: {kvp.Value}");
        }
    }
}
```

---

## 🔄 Algoritmos de Ordenação Avançados

### 📌 Comparação

| Algoritmo | Melhor | Médio | Pior | Espaço | Estável |
|-----------|--------|-------|------|--------|---------|
| **MergeSort** | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |
| **QuickSort** | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |
| **HeapSort** | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ |
| **RadixSort** | O(nk) | O(nk) | O(nk) | O(n+k) | ✅ |

### 💻 Implementações

#### JavaScript - MergeSort
```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  
  return result.concat(left.slice(i)).concat(right.slice(j));
}

console.log(mergeSort([64, 34, 25, 12, 22, 11, 90])); // [11, 12, 22, 25, 34, 64, 90]
```

#### Python - QuickSort
```python
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    
    return quick_sort(left) + middle + quick_sort(right)

print(quick_sort([64, 34, 25, 12, 22, 11, 90]))  # [11, 12, 22, 25, 34, 64, 90]
```

#### Java - HeapSort
```java
class HeapSort {
    public static void heapSort(int[] arr) {
        int n = arr.length;
        
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }
        
        for (int i = n - 1; i > 0; i--) {
            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;
            heapify(arr, i, 0);
        }
    }
    
    private static void heapify(int[] arr, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        
        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }
        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }
        
        if (largest != i) {
            int swap = arr[i];
            arr[i] = arr[largest];
            arr[largest] = swap;
            heapify(arr, n, largest);
        }
    }
    
    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        heapSort(arr);
        System.out.println(java.util.Arrays.toString(arr)); // [11, 12, 22, 25, 34, 64, 90]
    }
}
```

#### C# - MergeSort
```csharp
using System;

class MergeSort {
    public static void Sort(int[] arr) {
        if (arr.Length <= 1) return;
        MergeSortHelper(arr, 0, arr.Length - 1);
    }
    
    private static void MergeSortHelper(int[] arr, int left, int right) {
        if (left < right) {
            int mid = (left + right) / 2;
            MergeSortHelper(arr, left, mid);
            MergeSortHelper(arr, mid + 1, right);
            Merge(arr, left, mid, right);
        }
    }
    
    private static void Merge(int[] arr, int left, int mid, int right) {
        int[] temp = new int[right - left + 1];
        int i = left, j = mid + 1, k = 0;
        
        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
            }
        }
        
        while (i <= mid) temp[k++] = arr[i++];
        while (j <= right) temp[k++] = arr[j++];
        
        Array.Copy(temp, 0, arr, left, temp.Length);
    }
    
    static void Main() {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        Sort(arr);
        Console.WriteLine(string.Join(", ", arr)); // 11, 12, 22, 25, 34, 64, 90
    }
}
```

---

## 📐 Técnicas de Projeto

### 1️⃣ Divisão e Conquista

Divide o problema em subproblemas, resolve-os e combina os resultados.

**Exemplos**: MergeSort, Busca Binária, Quicksort

#### JavaScript
```javascript
function busca_binaria(arr, target) {
  let left = 0, right = arr.length - 1;
  
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

console.log(busca_binaria([1, 3, 5, 7, 9, 11], 7)); // 3
```

### 2️⃣ Programação Dinâmica

Armazena resultados de subproblemas para evitar recomputação.

**Exemplos**: Fibonacci, Mochila 0-1, Maior subsequência

#### Python
```python
def fibonacci_dp(n):
    if n <= 1:
        return n
    
    dp = [0] * (n + 1)
    dp[1] = 1
    
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    
    return dp[n]

print(fibonacci_dp(10))  # 55
```

#### Java - Mochila 0-1
```java
class Knapsack {
    public static int knapsack(int[] weights, int[] values, int capacity) {
        int n = weights.length;
        int[][] dp = new int[n + 1][capacity + 1];
        
        for (int i = 1; i <= n; i++) {
            for (int w = 1; w <= capacity; w++) {
                if (weights[i - 1] <= w) {
                    dp[i][w] = Math.max(
                        values[i - 1] + dp[i - 1][w - weights[i - 1]],
                        dp[i - 1][w]
                    );
                } else {
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }
        return dp[n][capacity];
    }
    
    public static void main(String[] args) {
        int[] weights = {2, 3, 4, 5};
        int[] values = {3, 4, 5, 6};
        int capacity = 8;
        System.out.println("Knapsack: " + knapsack(weights, values, capacity)); // 13
    }
}
```

### 3️⃣ Algoritmo Guloso

Faz escolhas localmente ótimas a cada passo.

**Exemplos**: Huffman, Kruskal, Seleção de Atividades

#### C#
```csharp
using System;
using System.Collections.Generic;

class ActivitySelection {
    public static int SelectActivities(int[] start, int[] end) {
        List<(int s, int e, int idx)> activities = new List<(int, int, int)>();
        for (int i = 0; i < start.Length; i++) {
            activities.Add((start[i], end[i], i));
        }
        
        activities.Sort((a, b) => a.e.CompareTo(b.e));
        
        int count = 1;
        int lastEnd = activities[0].e;
        
        for (int i = 1; i < activities.Count; i++) {
            if (activities[i].s >= lastEnd) {
                count++;
                lastEnd = activities[i].e;
            }
        }
        
        return count;
    }
    
    static void Main() {
        int[] start = {1, 3, 0, 5, 8, 5};
        int[] end = {2, 4, 6, 7, 9, 9};
        Console.WriteLine("Activities: " + SelectActivities(start, end)); // 4
    }
}
```

---

## 🎯 Exercícios e Desafios

### Nível 1 - Básico

1. **Árvore AVL**
   - Insira {10, 5, 15, 3, 7} em uma AVL
   - Identifique as rotações necessárias
   - Faça a travessia in-order

2. **Trie Simples**
   - Crie uma trie com {"dog", "doll", "cat", "car"}
   - Implemente busca por prefixo "do"
   - Implemente busca completa de "cat"

3. **Ordenação**
   - Implemente MergeSort para [38, 27, 43, 3, 9, 82, 10]
   - Implemente QuickSort para o mesmo array
   - Compare performance

### Nível 2 - Intermediário

1. **Dijkstra Completo**
   - Crie um grafo com 6 vértices
   - Implemente Dijkstra
   - Encontre o caminho mais curto entre dois vértices

2. **Programação Dinâmica**
   - Implemente Fibonacci com DP (n=20)
   - Implemente Mochila 0-1
   - Implemente Maior Subsequência Comum

3. **Tries Avançadas**
   - Implemente Trie com deletar palavras
   - Implemente busca com wildcards ("c.t" = "cat", "cot")

### Nível 3 - Avançado

1. **Kruskal/Prim**
   - Implemente Kruskal para MST
   - Implemente Prim para MST
   - Compare resultados

2. **Bellman-Ford**
   - Implemente Bellman-Ford
   - Teste com arestas negativas
   - Detecte ciclos negativos

3. **LCS com DP**
   - Implemente Longest Common Subsequence
   - Implemente Longest Common Substring
   - Use para detecção de similaridade

---

## 📚 Recursos Adicionais

### Visualizações
- [VisuAlgo](https://visualgo.net/): Visualizar algoritmos
- [Data Structure Visualizations](https://www.cs.usfca.edu/~galles/visualization/)

### Livros
- "Introduction to Algorithms" (Cormen et al.)
- "Algorithm Design Manual" (Skiena)

### Plataformas
- **LeetCode**: Problemas de algoritmos
- **HackerRank**: Desafios de programação
- **GeeksforGeeks**: Tutoriais detalhados

### Tópicos Relacionados
- Análise amortizada
- NP-completude
- Aproximation algorithms

---

**Próximos Passos**: Domine Grafos Avançados, Programação Dinâmica e estude Algoritmos Greedy! 🚀






## 3º Semestre – Superfaculdade AreaTIOmnitech - Estruturas de Dados e Algoritmos II

Estruturas de Dados e Algoritmos II aprofunda os conceitos de estruturas fundamentais e introduz algoritmos e técnicas mais avançados para resolver problemas complexos. Esta seção apresenta estruturas como árvores balanceadas, tries e grafos avançados, além de algoritmos de ordenação, busca e projeto (divisão e conquista, programação dinâmica), com suas complexidades, aplicações e exercícios.
1. Árvores Balanceadas

:DefiniçãoÁrvores binárias que mantêm balanceamento para garantir operações eficientes (O(log n)).  
:Tipos  
AVL: Altura dos subárvores difere no máximo por 1, com rotações para balanceamento.  
Rubro-Negras: Usa cores (vermelho/preto) para balanceamento, comum em bibliotecas padrão.  
B-Trees: Árvores multi-nível para grandes volumes de dados, usadas em bancos de dados.


:Operações  
Inserção, busca, remoção: O(log n) em AVL/Rubro-Negras; O(log_m n) em B-Trees (m = grau).  
Travessia: O(n).


:Aplicações  
Índices em bancos de dados (B-Trees).  
Estruturas de dados em linguagens como Java (TreeMap).


:Algoritmos Relacionados  
Rotações em AVL (esquerda, direita).  
Regras de recoloração em Rubro-Negras.


:VantagemBuscas e atualizações rápidas.  
:LimitaçãoComplexidade de implementação e manutenção do balanceamento.

2. Tries

:DefiniçãoÁrvores para armazenar strings, onde cada nó representa um caractere, otimizadas para buscas lexicográficas.  
:Operações  
Inserção, busca, remoção: O(m), onde m é o tamanho da string.  
Busca por prefixo: O(p), onde p é o tamanho do prefixo.


:Aplicações  
Autocompletar em motores de busca.  
Dicionários e corretores ortográficos.


:Algoritmos Relacionados  
Busca por prefixo.  
Compressão de tries (ex.: Patricia Trees).


:VantagemEficiente para strings.  
:LimitaçãoConsumo de memória elevado.

3. Grafos Avançados

:DefiniçãoEstruturas com vértices e arestas, modelando relações complexas (ex.: redes).  
:Operações  
Adição de vértices/arestas: O(1).  
Busca: O(V + E) com BFS/DFS.  
Caminhos mínimos: O(V log V) com Dijkstra; O(V * E) com Bellman-Ford.  
Árvore geradora mínima: O(E log V) com Kruskal ou Prim.


:Tipos  
Direcionados, ponderados, cíclicos.


:Aplicações  
Roteamento em redes (Dijkstra).  
Planejamento de projetos (caminho crítico).


:Algoritmos Relacionados  
Dijkstra: Menor caminho em grafos ponderados sem arestas negativas.  
Bellman-Ford: Menor caminho com arestas negativas.  
Kruskal/Prim: Árvores geradoras mínimas.


:VantagemModela problemas complexos.  
:LimitaçãoAlto custo computacional em grafos densos.

4. Algoritmos de Ordenação Avançados

:DefiniçãoAlgoritmos para organizar elementos em ordem crescente/decrescente.  
:Tipos  
MergeSort: Divide o array em metades, ordena e combina (O(n log n)).  
QuickSort: Escolhe pivô, particiona e ordena (O(n log n) médio, O(n²) pior caso).  
HeapSort: Usa heap para ordenar (O(n log n)).


:Aplicações  
Ordenação de bancos de dados.  
Pré-processamento para busca binária.


:VantagemEficiência em grandes conjuntos.  
:LimitaçãoQuickSort instável no pior caso; MergeSort requer memória extra.

5. Técnicas de Projeto de Algoritmos

:Divisão e ConquistaDivide o problema em subproblemas, resolve-os e combina resultados.  
Ex.: MergeSort, busca binária.  
Complexidade: Depende do problema (ex.: O(n log n) para MergeSort).


:Programação DinâmicaResolve subproblemas e armazena resultados para evitar recomputação.  
Ex.: Mochila 0-1, sequência de Fibonacci.  
Complexidade: O(n²) ou melhor, dependendo do problema.


:Algoritmo GulosoFaz escolhas localmente ótimas para alcançar solução global.  
Ex.: Algoritmo de Kruskal, Huffman.  
Complexidade: Geralmente O(E log V) ou O(n log n).


:Aplicações  
Compressão de dados (Huffman).  
Otimização de rotas (guloso).  
Planejamento de tarefas (programação dinâmica).



Mini Exercícios Práticos

Insira os valores {10, 5, 15, 3} em uma árvore AVL e descreva as rotações necessárias.
Construa uma trie para as palavras {"cat", "car", "cart"} e busque o prefixo "ca".
Aplique o algoritmo de Dijkstra em um grafo com vértices {A, B, C}, arestas A→B (2), A→C (5), B→C (1), começando em A.
Ordene o array {5, 2, 8, 1} usando MergeSort, mostrando os passos.
Resolva a sequência de Fibonacci para n=5 usando programação dinâmica.

Mini Exercícios Teóricos

Explique a diferença entre uma árvore AVL e uma Rubro-Negra em termos de balanceamento.
Por que uma trie é mais eficiente que uma Hash Table para buscas por prefixo?
Compare Dijkstra e Bellman-Ford para encontrar caminhos mínimos em grafos.
Como o MergeSort difere do QuickSort em termos de estabilidade e uso de memória?
Dê um exemplo de problema resolvido por programação dinâmica e explique por que ela é eficiente.

Exemplos de Código (Mantidos de Estruturas de Dados I para Consistência)
JavaScript (Pilha)
let stack = [];
stack.push(1); // Empilhar
stack.push(2);
console.log(stack.pop()); // Desempilhar: 2
console.log(stack); // [1]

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

Python (Hash Table - Dicionário)
hash_table = {}
hash_table["chave1"] = "valor1"
hash_table["chave2"] = "valor2"
print(hash_table["chave1"]) # Saída: valor1
del hash_table["chave2"]
print(hash_table) # Saída: {'chave1': 'valor1'}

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

✅ Respostas dos Exercícios Práticos

Árvore AVL: Inserção de {10, 5, 15, 3} → Rotações: Após inserir 3, subárvore esquerda de 10 fica desbalanceada (fator -2); rotação à direita em 10.
Trie: Inserção de {"cat", "car", "cart"} → Nós: c→a→t/r/t; busca por "ca" retorna todas as palavras.
Dijkstra: Menores caminhos de A: A→B (2), A→B→C (3). Passos: Visita A, atualiza B(2), C(5); visita B, atualiza C(3).
MergeSort: {5, 2, 8, 1} → Divide: {5,2}, {8,1} → Ordena: {2,5}, {1,8} → Combina: {1,2,5,8}.
Fibonacci (n=5): Tabela: F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5.
