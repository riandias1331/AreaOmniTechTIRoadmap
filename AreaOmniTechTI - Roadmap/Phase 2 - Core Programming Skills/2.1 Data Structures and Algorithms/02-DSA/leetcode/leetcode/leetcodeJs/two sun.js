// O Two Sum é um problema comum em entrevistas. A ideia é encontrar dois números em uma lista que, quando somados, dão um valor-alvo específico.

// Exemplo:
// Lista: [2, 7, 11, 15]
// Alvo: 9

// Solução: 2 + 7 = 9 → Retorna os índices [0, 1].
// Passo a Passo:
// Percorra a lista uma vez.
// Para cada número, veja se existe outro número que, somado ao atual, dá o alvo.
// Retorne os índices dos dois números.


// Função que encontra dois números em um array que somam o valor alvo ('target')
function twoSum(nums, target) {
    // Criamos um Map para armazenar os números do array como chave e seus índices como valor
    const map = new Map();

    // Percorremos o array para verificar cada número
    for (let i = 0; i < nums.length; i++) {
        // Calculamos o complemento necessário para atingir o 'target'
        const complement = target - nums[i];

        // Verificamos se o complemento já foi armazenado no Map
        if (map.has(complement)) {
            // Se o complemento for encontrado, retornamos os índices do complemento e do número atual
            return [map.get(complement), i];
        }

        // Se o complemento não foi encontrado, armazenamos o número atual e seu índice no Map
        map.set(nums[i], i);
    }
}
    // Caso não sejam encontrados
