#include <stdio.h>
#include <stdlib.h>

// Estrutura de um nó para lista encadeada
typedef struct Node {
    int data;
    struct Node* next;
} Node;

// Função para criar um novo nó
Node* createNode(int data) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

// Função para adicionar um nó no início da lista
void push(Node** head, int data) {
    Node* newNode = createNode(data);
    newNode->next = *head;
    *head = newNode;
}

// Função para imprimir a lista
void printList(Node* head) {
    Node* temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

// Estrutura de uma pilha usando lista encadeada
typedef struct Stack {
    Node* top;
} Stack;

// Função para inicializar a pilha
void initStack(Stack* stack) {
    stack->top = NULL;
}

// Função para empilhar um elemento
void pushStack(Stack* stack, int data) {
    push(&(stack->top), data);
}

// Função para desempilhar um elemento
int popStack(Stack* stack) {
    if (stack->top == NULL) {
        printf("Pilha vazia\n");
        return -1;
    }
    Node* temp = stack->top;
    int data = temp->data;
    stack->top = stack->top->next;
    free(temp);
    return data;
}

// Estrutura de uma fila usando lista encadeada
typedef struct Queue {
    Node* front;
    Node* rear;
} Queue;

// Função para inicializar a fila
void initQueue(Queue* queue) {
    queue->front = queue->rear = NULL;
}

// Função para enfileirar um elemento
void enqueue(Queue* queue, int data) {
    Node* newNode = createNode(data);
    if (queue->rear == NULL) {
        queue->front = queue->rear = newNode;
        return;
    }
    queue->rear->next = newNode;
    queue->rear = newNode;
}

// Função para desenfileirar um elemento
int dequeue(Queue* queue) {
    if (queue->front == NULL) {
        printf("Fila vazia\n");
        return -1;
    }
    Node* temp = queue->front;
    int data = temp->data;
    queue->front = queue->front->next;
    if (queue->front == NULL) {
        queue->rear = NULL;
    }
    free(temp);
    return data;
}

// Estrutura de um deque usando lista encadeada
typedef struct Deque {
    Node* front;
    Node* rear;
} Deque;

// Função para inicializar o deque
void initDeque(Deque* deque) {
    deque->front = deque->rear = NULL;
}

// Função para adicionar um elemento no início do deque
void addFront(Deque* deque, int data) {
    Node* newNode = createNode(data);
    if (deque->front == NULL) {
        deque->front = deque->rear = newNode;
        return;
    }
    newNode->next = deque->front;
    deque->front = newNode;
}

// Função para adicionar um elemento no final do deque
void addRear(Deque* deque, int data) {
    Node* newNode = createNode(data);
    if (deque->rear == NULL) {
        deque->front = deque->rear = newNode;
        return;
    }
    deque->rear->next = newNode;
    deque->rear = newNode;
}

// Função para remover um elemento do início do deque
int removeFront(Deque* deque) {
    if (deque->front == NULL) {
        printf("Deque vazio\n");
        return -1;
    }
    Node* temp = deque->front;
    int data = temp->data;
    deque->front = deque->front->next;
    if (deque->front == NULL) {
        deque->rear = NULL;
    }
    free(temp);
    return data;
}

// Função para remover um elemento do final do deque
int removeRear(Deque* deque) {
    if (deque->rear == NULL) {
        printf("Deque vazio\n");
        return -1;
    }
    Node* temp = deque->rear;
    int data = temp->data;
    if (deque->front == deque->rear) {
        deque->front = deque->rear = NULL;
    } else {
        Node* current = deque->front;
        while (current->next != deque->rear) {
            current = current->next;
        }
        deque->rear = current;
        deque->rear->next = NULL;
    }
    free(temp);
    return data;
}

int main() {
    // Exemplo de uso das estruturas

    // Lista
    Node* head = NULL;
    push(&head, 1);
    push(&head, 2);
    push(&head, 3);
    printf("Lista: ");
    printList(head);

    // Pilha
    Stack stack;
    initStack(&stack);
    pushStack(&stack, 1);
    pushStack(&stack, 2);
    pushStack(&stack, 3);
    printf("Pilha: %d\n", popStack(&stack));
    printf("Pilha: %d\n", popStack(&stack));

    // Fila
    Queue queue;
    initQueue(&queue);
    enqueue(&queue, 1);
    enqueue(&queue, 2);
    enqueue(&queue, 3);
    printf("Fila: %d\n", dequeue(&queue));
    printf("Fila: %d\n", dequeue(&queue));

    // Deque
    Deque deque;
    initDeque(&deque);
    addFront(&deque, 1);
    addRear(&deque, 2);
    addFront(&deque, 3);
    printf("Deque (frente): %d\n", removeFront(&deque));
    printf("Deque (traseira): %d\n", removeRear(&deque));

    return 0;
}