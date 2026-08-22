binary search: js, python, java, c++, c, c#, typescriptjs, python, java, c++, c, c#, typescript

# Basic Data Structures (JS, Python, Java, C++, C, C# e TypeScript)

Este documento apresenta implementações simples de **Linked List** e **Stack** em várias linguagens.

---

## 🟦 JavaScript

### Linked List

```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let temp = this.head;
    while (temp.next) temp = temp.next;
    temp.next = newNode;
  }
}
```

### Stack

```javascript
class Stack {
  constructor() {
    this.items = [];
  }

  push(value) { this.items.push(value); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
}
```

---

## 🐍 Python

### Linked List

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):
        new = Node(value)
        if not self.head:
            self.head = new
            return
        temp = self.head
        while temp.next:
            temp = temp.next
        temp.next = new
```

### Stack

```python
class Stack:
    def __init__(self):
        self.items = []

    def push(self, value): self.items.append(value)
    def pop(self): return self.items.pop()
    def peek(self): return self.items[-1]
```

---

## ☕ Java

### Linked List

```java
class Node {
    int value;
    Node next;
    Node(int value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    Node head;

    void append(int value) {
        Node newNode = new Node(value);
        if (head == null) {
            head = newNode;
            return;
        }
        Node temp = head;
        while (temp.next != null)
            temp = temp.next;
        temp.next = newNode;
    }
}
```

### Stack

```java
class Stack {
    private ArrayList<Integer> list = new ArrayList<>();
    void push(int v) { list.add(v); }
    int pop() { return list.remove(list.size() - 1); }
    int peek() { return list.get(list.size() - 1); }
}
```

---

## 💠 C++

### Linked List

```cpp
struct Node {
    int value;
    Node* next;
    Node(int v) : value(v), next(nullptr) {}
};

class LinkedList {
public:
    Node* head = nullptr;

    void append(int value) {
        Node* newNode = new Node(value);
        if (!head) { head = newNode; return; }
        Node* temp = head;
        while (temp->next) temp = temp->next;
        temp->next = newNode;
    }
};
```

### Stack

```cpp
class Stack {
private:
    vector<int> items;
public:
    void push(int v) { items.push_back(v); }
    int pop() { int v = items.back(); items.pop_back(); return v; }
    int peek() { return items.back(); }
};
```

---

## 🇨 C

### Linked List

```c
typedef struct Node {
    int value;
    struct Node* next;
} Node;

void append(Node** head, int value) {
    Node* newNode = malloc(sizeof(Node));
    newNode->value = value;
    newNode->next = NULL;

    if (*head == NULL) {
        *head = newNode;
        return;
    }

    Node* temp = *head;
    while (temp->next) temp = temp->next;
    temp->next = newNode;
}
```

### Stack

```c
typedef struct {
    int items[100];
    int top;
} Stack;

void push(Stack* s, int v) { s->items[++s->top] = v; }
int pop(Stack* s) { return s->items[s->top--]; }
int peek(Stack* s) { return s->items[s->top]; }
```

---

## 🟧 C#

### Linked List

```csharp
class Node {
    public int Value;
    public Node Next;
    public Node(int value) { Value = value; }
}

class LinkedList {
    public Node Head;

    public void Append(int value) {
        var newNode = new Node(value);
        if (Head == null) { Head = newNode; return; }
        var temp = Head;
        while (temp.Next != null) temp = temp.Next;
        temp.Next = newNode;
    }
}
```

### Stack

```csharp
class Stack {
    private List<int> items = new List<int>();
    public void Push(int v) => items.Add(v);
    public int Pop() { var v = items[^1]; items.RemoveAt(items.Count - 1); return v; }
    public int Peek() => items[^1];
}
```

---

## 🟨 TypeScript

### Linked List

```ts
class NodeTS {
  value: number;
  next: NodeTS | null = null;
  constructor(v: number) { this.value = v; }
}

class LinkedListTS {
  head: NodeTS | null = null;

  append(value: number) {
    const node = new NodeTS(value);
    if (!this.head) { this.head = node; return; }
    let temp = this.head;
    while (temp.next) temp = temp.next;
    temp.next = node;
  }
}
```

### Stack

```ts
class StackTS {
  items: number[] = [];
  push(v: number) { this.items.push(v); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
}
```

---

Se quiser, posso adicionar **Queue**, **Tree**, **Graph**, ou uma estrutura mais avançada como **Trie** ou **Hash Table**.

## Binary Search

### JavaScript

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
```

### Python

```python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

### Java

```java
public static int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = (left + right) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

### C++

```cpp
int binarySearch(vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

### C

```c
int binarySearch(int arr[], int size, int target) {
    int left = 0, right = size - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

### C#

```csharp
public static int BinarySearch(int[] arr, int target) {
    int left = 0, right = arr.Length - 1;
    while (left <= right) {
        int mid = (left + right) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

### TypeScript

```typescript
function binarySearch(arr: number[], target: number): number {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```
