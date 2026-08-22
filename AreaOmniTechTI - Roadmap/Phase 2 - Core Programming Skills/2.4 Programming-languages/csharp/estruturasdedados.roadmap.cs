//Vetores são arrays unidimensionais.  Matrizes são arrays bidimensionais.
// Vetor
int[] vetor = { 1, 2, 3, 4 };

// Matriz
int[,] matriz = {
    { 1, 2, 3 },
    { 4, 5, 6 },
    { 7, 8, 9 }
};

// arrays
int[] arr = { 1, 2, 3, 4 };
List<int> list = new List<int>(arr);
list.Add(5);  // Adiciona um elemento no final
int element = arr[0];  // Acessa o primeiro elemento

//pilhas
Stack<int> stack = new Stack<int>();
stack.Push(1);  // Adiciona um elemento
int last = stack.Pop();  // Remove e retorna o último elemento

//filas
