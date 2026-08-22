/**
 * Dada uma string de entrada ( s) e um padrão ( p), implemente a correspondência de padrão curinga com suporte para '?'e '*'onde:

'?'Corresponde a qualquer caractere único.
'*'Corresponde a qualquer sequência de caracteres (incluindo a sequência vazia).
A correspondência deve cobrir toda a sequência de entrada (não parcial).

Exemplo 1:

Entrada: s = "aa", p = "a"
 Saída: falso
 Explicação: "a" não corresponde à string inteira "aa".
Exemplo 2:

Entrada: s = "aa", p = "*"
 Saída: true
 Explicação:  '*' corresponde a qualquer sequência.
Exemplo 3:

Entrada: s = "cb", p = "?a"
 Saída: falso
 Explicação:  '?' corresponde a 'c', mas a segunda letra é 'a', que não corresponde a 'b'.
 

Restrições:

0 <= s.length, p.length <= 2000
scontém apenas letras minúsculas em inglês.
pcontém apenas letras minúsculas em inglês '?'ou '*'.
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function(s, p) {
    let sIndex = 0
    let pIndex = 0

    let pStarIndex = -1// onde começa
    let sStarIndex = -1

    while(sIndex < s.length){
        if(pIndex < p.length && p[pIndex] === s[sIndex]) {
            sIndex++
            pIndex++
        }else if (pIndex < p,length && p[pIndex] === '+'){
            p.sStarIndex = pIndex
            sStarIndex = sIndex
        }
    }

};

function comparaChar(s, p){
    if(p === '?') return
    return p === s
}