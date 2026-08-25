#include <stdio.h>
#include <stdlib.h>

// Vector (Array)
void vector_example() {
    int vector[5] = {1, 2, 3, 4, 5};
    for (int i = 0; i < 5; i++) {
        printf("%d ", vector[i]);
    }
    printf("\n");
}

// Stack
typedef struct Stack {
    int data[100];
    int top;
} Stack;

void init_stack(Stack *s) {
    s->top = -1;
}

void push(Stack *s, int value) {
    if (s->top < 99) {
        s->data[++(s->top)] = value;
    }
}

int pop(Stack *s) {
    if (s->top >= 0) {
        return s->data[(s->top)--];
    }
    return -1; // Stack underflow
}

// Queue
typedef struct Queue {
    int data[100];
    int front, rear;
} Queue;

void init_queue(Queue *q) {
    q->front = q->rear = -1;
}

void enqueue(Queue *q, int value) {
    if (q->rear < 99) {
        q->data[++(q->rear)] = value;
        if (q->front == -1) q->front = 0;
    }
}

int dequeue(Queue *q) {
    if (q->front != -1) {
        int value = q->data[q->front];
        if (q->front == q->rear) {
            q->front = q->rear = -1;
        } else {
            q->front++;
        }
        return value;
    }
    return -1; // Queue underflow
}

// Linked List
typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node* create_node(int value) {
    Node *new_node = (Node*)malloc(sizeof(Node));
    new_node->data = value;
    new_node->next = NULL;
    return new_node;
}

void append(Node **head, int value) {
    Node *new_node = create_node(value);
    if (*head == NULL) {
        *head = new_node;
    } else {
        Node *temp = *head;
        while (temp->next != NULL) {
            temp = temp->next;
        }
        temp->next = new_node;
    }
}

// Binary Tree
typedef struct TreeNode {
    int data;
    struct TreeNode *left, *right;
} TreeNode;

TreeNode* create_tree_node(int value) {
    TreeNode *new_node = (TreeNode*)malloc(sizeof(TreeNode));
    new_node->data = value;
    new_node->left = new_node->right = NULL;
    return new_node;
}

void insert(TreeNode **root, int value) {
    if (*root == NULL) {
        *root = create_tree_node(value);
    } else if (value < (*root)->data) {
        insert(&((*root)->left), value);
    } else {
        insert(&((*root)->right), value);
    }
}

// Graph (Adjacency Matrix)
#define MAX_VERTICES 10

typedef struct Graph {
    int adjMatrix[MAX_VERTICES][MAX_VERTICES];
    int numVertices;
} Graph;

void init_graph(Graph *g, int vertices) {
    g->numVertices = vertices;
    for (int i = 0; i < vertices; i++) {
        for (int j = 0; j < vertices; j++) {
            g->adjMatrix[i][j] = 0;
        }
    }
}

void add_edge(Graph *g, int src, int dest) {
    g->adjMatrix[src][dest] = 1;
    g->adjMatrix[dest][src] = 1; // For undirected graph
}

// Hash Table
#define TABLE_SIZE 10

typedef struct HashTable {
    int table[TABLE_SIZE];
} HashTable;

void init_hash_table(HashTable *ht) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        ht->table[i] = -1;
    }
}

int hash_function(int key) {
    return key % TABLE_SIZE;
}

void insert_hash(HashTable *ht, int key) {
    int index = hash_function(key);
    while (ht->table[index] != -1) {
        index = (index + 1) % TABLE_SIZE;
    }
    ht->table[index] = key;
}

int main() {
    // Example usage of the data structures

    // Vector
    vector_example();

    // Stack
    Stack s;
    init_stack(&s);
    push(&s, 10);
    push(&s, 20);
    printf("Popped from stack: %d\n", pop(&s));

    // Queue
    Queue q;
    init_queue(&q);
    enqueue(&q, 30);
    enqueue(&q, 40);
    printf("Dequeued from queue: %d\n", dequeue(&q));

    // Linked List
    Node *head = NULL;
    append(&head, 50);
    append(&head, 60);
    printf("Linked list head: %d\n", head->data);

    // Binary Tree
    TreeNode *root = NULL;
    insert(&root, 70);
    insert(&root, 80);
    printf("Binary tree root: %d\n", root->data);

    // Graph
    Graph g;
    init_graph(&g, 5);
    add_edge(&g, 0, 1);
    add_edge(&g, 1, 2);
    printf("Graph edge between 0 and 1: %d\n", g.adjMatrix[0][1]);

    // Hash Table
    HashTable ht;
    init_hash_table(&ht);
    insert_hash(&ht, 90);
    insert_hash(&ht, 100);
    printf("Hash table value at index 0: %d\n", ht.table[0]);

    return 0;
}