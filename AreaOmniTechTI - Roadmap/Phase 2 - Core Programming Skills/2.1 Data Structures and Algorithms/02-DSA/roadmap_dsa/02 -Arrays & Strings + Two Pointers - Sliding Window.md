Em entrevistas e estruturas de dados, Arrays & Strings combinados com Two Pointers (Dois Ponteiros) e Sliding Window (Janela Deslizante) representam um dos padrões mais cobrados para otimizar algoritmos de $O(n^2)$ para $O(n)$.1. Two Pointers (Dois Ponteiros)Utiliza dois índices (ponteiros) para iterar sobre a estrutura de dados simultaneamente.Quando usar?Arrays ordenados onde você precisa encontrar pares ou subconjuntos que somam um valor.Reorganizar/inverter elementos em tempo de execução (ex: palíndromos, remoção de duplicatas).Comparar elementos das duas extremidades para o centro (ou do mesmo início em velocidades diferentes).Padrão 1: Ponteiros Opostos (Início e Fim)Utilizado quando a estrutura está ordenada ou você precisa processar das pontas para o meio.JavaScript// Exemplo: Checar se uma string é Palíndromo
function isPalindrome(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        if (s[left] !== s[right]) return false;
        left++;
        right--;
    }
    return true;
}
Padrão 2: Ponteiros Lento e Rápido (Same-Direction / Fast & Slow)Utilizado para remover elementos em memória (in-place) ou detectar ciclos.JavaScript// Exemplo: Remover duplicatas de um Array Ordenado
function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    
    let slow = 0; // Aponta para a última posição com valor único
    
    for (let fast = 1; fast < nums.length; fast++) {
        if (nums[fast] !== nums[slow]) {
            slow++;
            nums[slow] = nums[fast];
        }
    }
    return slow + 1; // Retorna o tamanho do novo array
}
2. Sliding Window (Janela Deslizante)Técnica usada para encontrar sub-arrays ou sub-strings contíguas que satisfazem determinada condição, evitando recalcular somas ou subconjuntos do zero.Quando usar?Problemas que pedem o maior, menor ou exato sub-array/sub-string contíguo.Média móvel, soma máxima de $k$ elementos consecutivos, sub-string sem caracteres repetidos.Padrão 1: Janela de Tamanho Fixo ($k$)A dimensão da janela nunca muda. Você adiciona o novo elemento da direita e remove o elemento que ficou para trás na esquerda.JavaScript// Exemplo: Maior soma de um sub-array de tamanho K
function maxSubArraySum(arr, k) {
    let maxSum = 0;
    let windowSum = 0;

    // 1. Constrói a primeira janela
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    maxSum = windowSum;

    // 2. Desliza a janela pelo resto do array
    for (let i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k]; // Adiciona o novo, remove o antigo
        maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum;
}
Padrão 2: Janela de Tamanho Variável (Expansão e Contração)A janela cresce para a direita até atingir uma condição válida/inválida, e depois encolhe pela esquerda para otimizar a busca.JavaScript// Exemplo: Sub-string mais longa sem caracteres repetidos
function lengthOfLongestSubstring(s) {
    let charSet = new Set();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        // Enquanto houver duplicata, encolhe a janela pela esquerda
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        
        // Expande a janela adicionando o elemento da direita
        charSet.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}
Comparativo RápidoTécnicaComplexidade de Tempo TípicaComplexidade de EspaçoPonto-Chave no CódigoTwo Pointers$O(n)$$O(1)$Usualmente envolve ordenar o array ou usar dois índices (left, right)Sliding Window$O(n)$$O(1)$ a $O(k)$Mantém estado da sub-janela em tempo real (windowSum, Set ou HashMap)