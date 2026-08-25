 3º Semestre – Superfaculdade AreaTIChatGPT

🔹 Probabilidade e Estatística I

Probabilidade e Estatística são ferramentas fundamentais para modelar incertezas e analisar dados. Probabilidade estuda eventos aleatórios, enquanto estatística organiza e interpreta dados. Esta seção apresenta conceitos básicos, fórmulas, exemplos práticos e exercícios para iniciantes.

1. Fundamentos de Probabilidade





:Definição
Probabilidade mede a chance de um evento ocorrer, expressa entre 0 e 1.



:Conceitos





Espaço Amostral (S): Conjunto de todos os resultados possíveis (ex.: lançar um dado → S = {1, 2, 3, 4, 5, 6}).



Evento: Subconjunto do espaço amostral (ex.: "sair número par" = {2, 4, 6}).



Probabilidade de um Evento (P(A)): P(A) = (número de casos favoráveis) / (total de casos), para eventos equiprováveis.



Probabilidade Condicional: P(A|B) = P(A ∩ B) / P(B), probabilidade de A dado que B ocorreu.



Eventos Independentes: P(A ∩ B) = P(A) · P(B).



:Exemplo





Lançar um dado: P(sair 6) = 1/6 ≈ 0,167.



Duas moedas: P(cara em ambas) = P(cara na 1ª) · P(cara na 2ª) = 0,5 · 0,5 = 0,25.



:Aplicações





Previsão de falhas em sistemas, jogos, análise de riscos.

2. Variáveis Aleatórias





:Definição
Função que associa números a resultados de um experimento aleatório.



:Tipos





Discreta: Valores finitos ou contáveis (ex.: número de clientes em uma fila).



Contínua: Valores em um intervalo (ex.: tempo de espera).



:Conceitos





Valor Esperado (E[X]): Média ponderada, E[X] = Σ(x · P(x)) para discretas.



Variância (Var(X)): Mede dispersão, Var(X) = E[(X - E[X])²].



:Exemplo





Dado: E[X] = 1·(1/6) + 2·(1/6) + ... + 6·(1/6) = 3,5.



Var(X) = Σ((x - 3,5)² · (1/6)) ≈ 2,917.



:Aplicações





Modelagem de tempos de resposta, análise de dados.

3. Estatística Descritiva





:Definição
Organização e resumo de dados para análise.



:Medidas de Tendência Central





Média: Soma dos valores dividida pelo total (ex.: {2, 4, 6} → média = 4).



Mediana: Valor central após ordenação (ex.: {2, 4, 6} → mediana = 4).



Moda: Valor mais frequente (ex.: {2, 4, 4, 6} → moda = 4).



:Medidas de Dispersão





Variância: Média dos quadrados das diferenças em relação à média.



Desvio Padrão: Raiz quadrada da variância.



Amplitude: Máximo - mínimo.



:Exemplo





Dados: {10, 20, 20, 30}.



Média: (10 + 20 + 20 + 30) / 4 = 20.



Mediana: 20 (ordenado: {10, 20, 20, 30}).



Desvio Padrão: √[((10-20)² + (20-20)² + (20-20)² + (30-20)²) / 4] ≈ 7,07.



:Aplicações





Relatórios, análise de desempenho, resumos de dados.

4. Introdução à Inferência Estatística





:Definição
Uso de amostras para inferir características de uma população.



:Conceitos





Amostra: Subconjunto da população.



População: Conjunto total de dados.



Intervalo de Confiança: Intervalo estimado para um parâmetro (ex.: média populacional).



:Exemplo





Amostra de 10 alunos tem média de notas 7,0. Intervalo de confiança (95%) pode ser [6,5, 7,5].



:Aplicações





Pesquisas, testes de hipóteses, previsões.

Exemplos Práticos

Probabilidade





Lançar dois dados: Qual a probabilidade de a soma ser 7?





Espaço amostral: 36 combinações (6 × 6).



Casos favoráveis: {(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)} = 6.



P(soma = 7) = 6/36 = 1/6 ≈ 0,167.

Estatística Descritiva (Python)

dados = [10, 20, 20, 30]
media = sum(dados) / len(dados)  # 20
mediana = sorted(dados)[len(dados)//2] if len(dados)%2 else sum(sorted(dados)[len(dados)//2-1:len(dados)//2+1])/2  # 20
desvio_padrao = (sum((x - media) ** 2 for x in dados) / len(dados)) ** 0.5  # ~7.07
print(f"Média: {media}, Mediana: {mediana}, Desvio Padrão: {desvio_padrao:.2f}")

Mini Exercícios Práticos





Calcule a probabilidade de tirar um número ímpar ao lançar um dado (1 a 6).



Para os dados {5, 7, 7, 8, 10}, calcule média, mediana e desvio padrão.



Simule o lançamento de duas moedas e calcule a probabilidade de obter pelo menos uma cara.



Para uma amostra {15, 18, 20, 22}, estime a média e a amplitude.

Mini Exercícios Teóricos





Explique a diferença entre probabilidade condicional e eventos independentes.



Por que a mediana é menos sensível a valores extremos do que a média?



Como a variância mede a dispersão dos dados? Dê um exemplo.



Qual a importância de um intervalo de confiança em inferência estatística?

✅ Respostas dos Exercícios Práticos





Probabilidade (Número Ímpar):





Espaço amostral: {1, 2, 3, 4, 5, 6}.



Casos favoráveis: {1, 3, 5} = 3.



P(ímpar) = 3/6 = 0,5.



Média, Mediana, Desvio Padrão:





Dados: {5, 7, 7, 8, 10}.



Média: (5 + 7 + 7 + 8 + 10) / 5 = 7,4.



Mediana: 7 (ordenado: {5, 7, 7, 8, 10}).



Desvio Padrão: √[((5-7,4)² + (7-7,4)² + (7-7,4)² + (8-7,4)² + (10-7,4)²) / 5] ≈ 1,67.



Probabilidade (Pelo Menos Uma Cara):





Espaço amostral: {CC, CK, KC, KK} = 4.



Casos favoráveis: {CC, CK, KC} = 3.



P(pelo menos uma cara) = 3/4 = 0,75.



Média e Amplitude:





Dados: {15, 18, 20, 22}.



Média: (15 + 18 + 20 + 22) / 4 = 18,75.



Amplitude: 22 - 15 = 7.