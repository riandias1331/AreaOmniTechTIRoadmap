4º Semestre – Superfaculdade AreaTIChatGPT
🔹 Probabilidade e Estatística II
Probabilidade e Estatística II aprofunda conceitos para análise avançada de dados, com foco em distribuições probabilísticas, testes de hipóteses, regressão e inferência bayesiana. Esta seção é essencial para aplicações em machine learning, análise de risco e big data, alinhando-se com as demandas de 2025 para ciência de dados e inteligência artificial.
Roadmap: Alinha com Seção 13 (Data Science).

História e Contexto
Probabilidade e estatística formam a base da ciência de dados moderna, com raízes no século XVII (Pascal, Fermat) e avanços no século XX (Fisher, Bayes). Em 2025, esses conceitos são fundamentais para modelagem preditiva, otimização e análise de grandes volumes de dados em áreas como tecnologia, finanças e saúde.

1. Fundamentos de Probabilidade
:DefiniçãoProbabilidade quantifica a incerteza de eventos, modelando variáveis aleatórias e suas distribuições.
:Conceitos-Chave  

Variáveis Aleatórias: Quantidades com resultados incertos, discretas (ex.: número de clientes) ou contínuas (ex.: tempo de resposta).  
Distribuições:  
Normal: Dados simétricos (ex.: alturas de pessoas), definida por média (μ) e desvio padrão (σ).  
Binomial: Conta sucessos em n tentativas (ex.: cliques em um anúncio).  
Poisson: Modela eventos raros em intervalo fixo (ex.: chamadas em call center).


Expectativa (E[X]): Valor médio esperado de uma variável aleatória.Ex.: Para uma moeda justa, E[X] = 0,5 (cara = 1, coroa = 0).  
Variância (Var(X)): Mede dispersão em torno da expectativa.Ex.: Var(X) = E[(X - μ)²].  
Teorema de Bayes: Atualiza probabilidades com novas evidências.Fórmula: P(A|B) = [P(B|A) * P(A)] / P(B).Ex.: Probabilidade de doença dado um teste positivo.

:AplicaçõesPrevisão de falhas em sistemas, modelagem de tráfego de rede, algoritmos de recomendação.

2. Estatística Avançada
:DefiniçãoEstatística analisa dados para inferências, testes e modelagem preditiva.
:Conceitos-Chave  

Testes de Hipóteses: Valida afirmações sobre populações.  
t-test: Compara médias de grupos (ex.: desempenho de dois algoritmos).  
Chi-quadrado: Testa independência entre variáveis categóricas (ex.: preferência de produto por gênero).


Regressão:  
Linear: Modela relação linear entre variáveis (ex.: y = β₀ + β₁x).  
Logística: Prediz probabilidades para variáveis binárias (ex.: churn de clientes).


Análise de Variância (ANOVA): Compara médias de múltiplos grupos (ex.: desempenho de três modelos de ML).  
Inferência Bayesiana: Usa priors e evidências para atualizar crenças (ex.: previsão de vendas com dados históricos).  
Correlação vs. Causalidade: Correlação mede associação (ex.: Pearson); causalidade exige experimentos controlados.

:AplicaçõesMachine learning (ex.: regressão para previsão de preços), análise de risco (ex.: seguros), otimização de sistemas.

3. Exemplos Práticos
Distribuição Normal  

Calcular probabilidade de um servidor responder em menos de 2s (μ = 1,5s, σ = 0,3s):  from scipy.stats import norm
prob = norm.cdf(2, loc=1.5, scale=0.3)
print(prob)  # ~0.952 (95,2% de chance)



Teorema de Bayes  

Ex.: Probabilidade de um cliente comprar (A) dado que clicou em um anúncio (B).  
P(A) = 0,1 (10% compram), P(B|A) = 0,8 (80% dos compradores clicam), P(B) = 0,3 (30% clicam).  
P(A|B) = (0,8 * 0,1) / 0,3 = 0,2667 (26,67%).



t-test  

Comparar tempos de resposta de dois servidores:  from scipy.stats import ttest_ind
servidor1 = [1.2, 1.3, 1.1, 1.4]
servidor2 = [1.5, 1.6, 1.4, 1.7]
stat, p = ttest_ind(servidor1, servidor2)
print(p)  # p < 0,05 indica diferença significativa



Regressão Linear  

Prever vendas com base em gastos com marketing:  from sklearn.linear_model import LinearRegression
X = [[100], [200], [300]]  # Gastos
y = [10, 20, 25]  # Vendas
model = LinearRegression().fit(X, y)
print(model.predict([[400]]))  # Previsão para 400



Correlação (Pearson)  

Verificar relação entre tempo de uso e satisfação:  from scipy.stats import pearsonr
tempo = [1, 2, 3, 4]
satisfacao = [2, 4, 5, 8]
corr, _ = pearsonr(tempo, satisfacao)
print(corr)  # ~0,98 (alta correlação)




4. Mini Exercícios Práticos

Calcule a probabilidade de 3 sucessos em 5 tentativas (p = 0,4) usando a distribuição binomial.  
Aplique um t-test para comparar o desempenho de duas APIs (tempos de resposta em ms: API1 = [50, 55, 60], API2 = [70, 75, 80]).  
Implemente uma regressão linear para prever o preço de produtos com base no tamanho (ex.: tamanho = [10, 20, 30], preço = [100, 180, 250]).  
Use o teorema de Bayes para calcular a probabilidade de um usuário ser premium dado que acessou uma feature (P(premium) = 0,2, P(feature|premium) = 0,9, P(feature) = 0,3).  
Execute uma ANOVA para comparar tempos de resposta de três servidores (ex.: dados fornecidos).


5. Mini Exercícios Teóricos

Explique a diferença entre distribuições binomial e Poisson, com exemplos.  
Por que testes de hipóteses são importantes em ciência de dados? Dê um exemplo.  
Como a regressão logística difere da linear? Cite uma aplicação.  
Explique correlação vs. causalidade com um cenário prático.  
Como a inferência bayesiana é usada em machine learning? Dê um exemplo.  
Por que a variância é importante para análise de dados?


6. Respostas dos Exercícios Práticos
1. Distribuição Binomial  

P(X = 3) para n = 5, p = 0,4:  from scipy.stats import binom
prob = binom.pmf(k=3, n=5, p=0.4)
print(prob)  # ~0,2304 (23,04%)



2. t-test  

Comparar APIs:  from scipy.stats import ttest_ind
api1 = [50, 55, 60]
api2 = [70, 75, 80]
stat, p = ttest_ind(api1, api2)
print(p)  # ~0,002 (diferença significativa, p < 0,05)



3. Regressão Linear  

Prever preço com base no tamanho:  from sklearn.linear_model import LinearRegression
X = [[10], [20], [30]]
y = [100, 180, 250]
model = LinearRegression().fit(X, y)
print(model.predict([[40]]))  # ~316,67



4. Teorema de Bayes  

P(premium|feature) = [P(feature|premium) * P(premium)] / P(feature).  
Cálculo: (0,9 * 0,2) / 0,3 = 0,6 (60%).

5. ANOVA  

Comparar servidores (ex.: servidor1 = [1.1, 1.2, 1.3], servidor2 = [1.4, 1.5, 1.6], servidor3 = [1.2, 1.3, 1.4]):  from scipy.stats import f_oneway
servidor1 = [1.1, 1.2, 1.3]
servidor2 = [1.4, 1.5, 1.6]
servidor3 = [1.2, 1.3, 1.4]
stat, p = f_oneway(servidor1, servidor2, servidor3)
print(p)  # p < 0,05 indica diferença significativa




7. Respostas dos Exercícios Teóricos

Binomial vs. Poisson  

Binomial: Modela sucessos em n tentativas com probabilidade p (ex.: 5 cliques em 10 anúncios, p = 0,5).  
Poisson: Modela eventos raros em intervalo fixo (ex.: 3 falhas de servidor por hora).  
Diferença: Binomial tem número fixo de tentativas; Poisson é para eventos contínuos.


Testes de Hipóteses  

Permitem validar afirmações com dados (ex.: "nova API é mais rápida").  
Ex.: t-test para verificar se um novo algoritmo reduz tempo de processamento.


Regressão Logística vs. Linear  

Linear: Prediz valores contínuos (ex.: preço).  
Logística: Prediz probabilidades para eventos binários (ex.: cliente comprará ou não).  
Aplicação: Prever churn de usuários em SaaS.


Correlação vs. Causalidade  

Correlação: Associação estatística (ex.: mais acessos ao site e mais vendas).  
Causalidade: Uma variável causa outra (ex.: campanha publicitária aumenta vendas).  
Ex.: Correlação entre tempo de estudo e notas não prova que estudar mais causa notas altas (outros fatores podem influenciar).


Inferência Bayesiana em ML  

Usa priors para melhorar predições com novos dados.  
Ex.: Modelos bayesianos em recomendação ajustam preferências com base em interações do usuário.


Importância da Variância  

Mede dispersão dos dados, indicando confiabilidade da média.  
Ex.: Baixa variância em tempos de resposta de servidores sugere estabilidade.




8. Desafios Práticos
Desafio 1: Análise de Desempenho  

Colete tempos de resposta de três APIs (ex.: 10 amostras cada).  
Aplique ANOVA para verificar diferenças significativas.  
Use regressão linear para prever tempos com base em carga (ex.: número de requisições).

Desafio 2: Previsão com Bayes  

Implemente o teorema de Bayes para prever a probabilidade de falha de um servidor dado um alerta (ex.: P(falha) = 0,05, P(alerta|falha) = 0,95, P(alerta) = 0,1).  
Integre com Python para automatizar cálculos.


9. Recursos

Livro: Statistics for Data Scientists (Maurits Kaptein, Edwin van den Heuvel).  
SciPy: Official Docs.  
Scikit-learn: Regression Guide.  
Khan Academy: Probability and Statistics.


10. Dicas para o Sucesso

Ambiente: Use Python com Jupyter Notebook, SciPy e Scikit-learn para experimentos.  
Cronograma: 1-2 horas/dia para praticar distribuições e testes estatísticos.  
Prática Extra: Aplique conceitos em um dataset real (ex.: Kaggle).  
Contexto 2025: Prepare-se para machine learning, análise de big data e otimização de sistemas.

Entrega: Crie um Gist no GitHub com respostas dos exercícios, códigos Python e visualizações (ex.: histogramas). Responda com o link.