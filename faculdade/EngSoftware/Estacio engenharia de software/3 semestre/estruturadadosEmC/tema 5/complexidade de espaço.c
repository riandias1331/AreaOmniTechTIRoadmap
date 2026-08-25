/**
Por exemplo, suponhamos que desejamos ordenar números inteiros contidos no intervalo [0, 100000],
armazenados em um vetor V de tamanho n. Podemos instanciar um vetor AUX de tamanho 100000
 inicializar este vetor com valor zero, por exemplo, e percorrer o vetor a ser ordenado da seguinte forma:
*/
Para i = 1 até n
2		aux [V[i]]=1;

//Após esta operação, percorremos o vetor auxiliar, colocando em V os valores do índice que não possuem valor zero.

  
                    
1	j=0;
2	para i = 0 ate 100000
3		se (aux[i] == 1)
4			inicio
5				V[j]=i;
5				j++;
7			fim