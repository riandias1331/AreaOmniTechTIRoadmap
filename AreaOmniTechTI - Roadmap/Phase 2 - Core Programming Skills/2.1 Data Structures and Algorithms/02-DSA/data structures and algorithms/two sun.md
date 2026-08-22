Perfeito — vou assumir que por "two sun" você quis dizer o clássico problema Two Sum (do LeetCode): dado um array nums e um target, encontrar os índices de dois números em nums cuja soma é target. Vou fornecer soluções em inglês para as linguagens pedidas (C, Java, Python, C#, JavaScript e TypeScript) — cada exemplo inclui um caso de teste — e no final faço um texto explicando o algoritmo (tradução/guia em português) válido para todas as linguagens.

C (brute-force, simples e portável)
#include <stdio.h>
#include <stdlib.h>

/* Two Sum - brute force O(n^2) */
int* twoSum(int* nums, int numsSize, int target){
    int *res = (int*)malloc(2 * sizeof(int));
    for(int i = 0; i < numsSize; i++){
        for(int j = i + 1; j < numsSize; j++){
            if(nums[i] + nums[j] == target){
                res[0] = i;
                res[1] = j;
                return res;
            }
        }
    }
    // if not found
    res[0] = -1;
    res[1] = -1;
    return res;
}

int main() {
    int nums[] = {2, 7, 11, 15};
    int target = 9;
    int n = sizeof(nums) / sizeof(nums[0]);
    int *ans = twoSum(nums, n, target);
    printf("Indices: [%d, %d]\n", ans[0], ans[1]); // expected [0, 1]
    free(ans);
    return 0;
}

Java (HashMap — O(n))
import java.util.HashMap;
import java.util.Map;
import java.util.Arrays;

public class TwoSum {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for(int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if(map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] nums = {2,7,11,15};
        int target = 9;
        int[] res = twoSum(nums, target);
        System.out.println(Arrays.toString(res)); // [0, 1]
    }
}

Python (dict — O(n))
def two_sum(nums, target):
    d = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in d:
            return [d[complement], i]
        d[num] = i
    return [-1, -1]

# example
nums = [2, 7, 11, 15]
target = 9
print(two_sum(nums, target))  # [0, 1]

C# (Dictionary — O(n))
using System;
using System.Collections.Generic;

class TwoSumProgram {
    static int[] TwoSum(int[] nums, int target) {
        var dict = new Dictionary<int,int>();
        for (int i = 0; i < nums.Length; i++) {
            int comp = target - nums[i];
            if (dict.ContainsKey(comp)) return new int[] { dict[comp], i };
            dict[nums[i]] = i;
        }
        return new int[] { -1, -1 };
    }

    static void Main() {
        int[] nums = {2,7,11,15};
        int[] res = TwoSum(nums, 9);
        Console.WriteLine($"[{res[0]}, {res[1]}]"); // [0, 1]
    }
}

JavaScript (Node.js style, Map — O(n))
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (map.has(comp)) return [map.get(comp), i];
    map.set(nums[i], i);
  }
  return [-1, -1];
}

// example
const nums = [2,7,11,15];
console.log(twoSum(nums, 9)); // [0, 1]

TypeScript (typed, Map — O(n))
function twoSum(nums: number[], target: number): [number, number] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    const idx = map.get(comp);
    if (idx !== undefined) return [idx, i];
    map.set(nums[i], i);
  }
  return [-1, -1];
}

// example
const nums = [2,7,11,15];
console.log(twoSum(nums, 9)); // [0, 1]

Explicação / Tradução do algoritmo (guia em português — válido para todas as linguagens)

Problema (em uma frase):
Dado um array nums e um número target, encontre dois índices i e j (i != j) tais que nums[i] + nums[j] == target. Retorne os índices.

Ideia principal (abordagem ótima O(n)):
Percorra o array uma única vez. Para cada elemento atual x = nums[i], calcule o complemento c = target - x. Se já vimos c antes (guardado em um dicionário/hashmap/Map onde a chave é o valor e o valor é o índice), então sabemos imediatamente que c + x == target e podemos retornar os índices: o índice salvo para c e o índice atual i. Caso contrário, registre x no mapa com seu índice e continue. Assim, cada número é inserido no mapa no máximo uma vez e verificado uma vez → tempo O(n). Espaço extra O(n) para o mapa.

Passos concretos (pseudocódigo genérico):

Crie um mapa vazio map que mapeia valor → índice.

Para i de 0 até len(nums)-1:

x = nums[i]

c = target - x

Se c está em map:

Retorne [ map[c], i ] (índice do complemento e índice atual)

Senão, faça map[x] = i

Se terminar o loop sem achar, retorne um par inválido (ex.: [-1, -1]) ou lance erro, conforme especificação.

Por que isso funciona:
Porque ao percorrer, você garante que, ao encontrar x, todos os elementos anteriores já estão no map. Se algum desses elementos anteriores é o complemento necessário, então encontramos a solução imediatamente. Não é necessário procurar à frente porque o complemento estaria entre os elementos já vistos.

Complexidade:

Tempo: O(n) — cada elemento é processado uma vez.

Espaço: O(n) — no pior caso armazenamos todos os elementos no mapa.

Observações práticas por linguagem:

Em Python use dict, em Java use HashMap<Integer,Integer>, em C# Dictionary<int,int>, em JS/TS use Map<number,number>.

Em C puro, por portabilidade, às vezes é mais simples implementar a versão O(n^2) (dois loops), ou então implementar sua própria tabela hash/open-addressing se quiser O(n).

Tome cuidado com valores duplicados: o mapa armazena o último (ou primeiro, dependendo da ordem) índice de um valor; o algoritmo funciona porque verificamos o complemento antes de inserir o elemento atual — assim, não confundimos o mesmo índice com ele próprio.

Dica de debugging:
Teste com casos:

[2,7,11,15], target=9 → [0,1]

[3,3], target=6 → [0,1] (duplicados)

valores negativos, target negativo, ou array grande — verifique limites de int/overflow quando aplicável (C/Java/C#).

Se quiser, eu posso:

Gerar testes adicionais (unit tests) para cada linguagem;

Converter a versão C para uma implementação com tabela hash (mais eficiente);

Explicar passo-a-passo a execução do algoritmo em cima de um exemplo específico (com mapa mostrando mudanças).

Quer que eu adicione comentários linha-a-linha em alguma das versões de código?

ChatGPT can make mistakes. Check important info.