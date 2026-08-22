/**
 * 
Explicação:

Criamos um mapa (estrutura de dados de chave-valor) para armazenar números e seus índices.

Percorremos a lista de números e verificamos se o complemento do número atual já existe no mapa.

Se sim, retornamos os índices.

Caso contrário, armazenamos o número no mapa.
 */
/**
 * 
 * @param {*} numeros 
 * @param {*} alvo 
 * @returns 
 */

function somaDeDois(numeros, alvo) {
    let mapa = new Map();
    for (let i = 0; i < numeros.length; i++) {
        let complemento = alvo - numeros[i];
        if (mapa.has(complemento)) {
            return [mapa.get(complemento), i];
        }
        mapa.set(numeros[i], i);
    }
    return [];
}
