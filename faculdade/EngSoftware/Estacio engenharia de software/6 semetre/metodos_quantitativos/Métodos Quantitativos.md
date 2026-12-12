# Métodos Quantitativos — Guia de Estudos Organizado

## Introdução

A **Pesquisa Operacional (PO)** é uma disciplina interdisciplinar que aplica métodos quantitativos e modelagem matemática para apoiar a tomada de decisão em sistemas complexos. Seu objetivo é otimizar processos e recursos — seja maximizando lucros ou minimizando custos —, respeitando restrições do mundo real.

Este guia organiza os conceitos fundamentais da PO, os modelos de Programação Linear, a Dualidade e a Análise de Sensibilidade, além de um compilado comentado de questões para revisão.

---

## 1. O que é Pesquisa Operacional e para que serve

A Pesquisa Operacional fornece bases quantitativas para decisões gerenciais. Nascida da necessidade de resolver problemas logísticos e militares, hoje aplica-se a áreas como indústria, logística, finanças, saúde e gestão pública.

O processo típico da PO segue três etapas:

1. **Análise do problema:** identificar variáveis modificáveis, objetivos e restrições (orçamento, capacidade, regulação).
2. **Modelagem matemática:** traduzir o problema em variáveis de decisão, função objetivo e restrições.
3. **Resolução e validação:** aplicar algoritmos e verificar se a solução faz sentido no contexto real.

### 1.1 Tipos de problemas tratados pela PO

A PO abrange diversas famílias de problemas, cada uma com métodos específicos:

| Família de Problemas | Característica Central | Exemplo Típico |
| :--- | :--- | :--- |
| **Programação Linear (PL)** | Variáveis contínuas; objetivo e restrições lineares | Alocação de recursos, mix de produção |
| **Programação Inteira (PLNE)** | Variáveis inteiras ou binárias | Alocação de máquinas, decisões sim/não |
| **Problemas de Transporte** | Oferta e demanda entre origens e destinos | Frete de fábricas para revendedores |
| **Problemas de Mistura/Dieta** | Combinação proporcional de insumos | Ração animal, dieta nutricional |
| **Problemas de Grafos e Redes** | Caminhos, fluxos e árvores | Roteirização, redes logísticas |
| **Filas e Estoque** | Modelagem estocástica | Dimensionamento de atendimento, níveis de estoque |
| **Otimização Combinatória** | Espaço finito, mas imenso, de soluções | Caixeiro-viajante, mochila |

---

## 2. Programação Linear (PL)

A **Programação Linear (PL)** é a técnica mais difundida da PO. Um modelo de PL busca otimizar (maximizar ou minimizar) uma função objetivo linear, sujeita a um conjunto de restrições lineares.

### 2.1 Estrutura de um modelo de PL

Todo modelo de PL possui três componentes fundamentais:

* **Variáveis de decisão ($x_1, x_2, \dots, x_n$):** o que se deseja determinar (quantidades a produzir, recursos a alocar).
* **Função objetivo ($Z$):** a medida de desempenho a ser otimizada (lucro, custo, distância).
* **Restrições:** as limitações do mundo real (capacidade, orçamento, demanda).

**Forma geral de um modelo de maximização:**

$$\text{Max } Z = c_1x_1 + c_2x_2 + \dots + c_nx_n$$

**Sujeito a:**

$$a_{11}x_1 + \dots + a_{1n}x_n \leq b_1$$
$$\vdots$$
$$a_{m1}x_1 + \dots + a_{mn}x_n \leq b_m$$
$$x_1, \dots, x_n \geq 0$$

### 2.2 Classificação dos modelos

Os modelos de otimização são classificados quanto à natureza das variáveis e das funções:

* **Linear vs. Não linear:** se a função objetivo e as restrições são lineares, o modelo é linear; caso contrário, é não linear.
* **Inteiro vs. Não inteiro (contínuo):** se as variáveis podem assumir valores fracionários, o modelo é não inteiro (ou contínuo). Se exigem valores inteiros, trata-se de um modelo inteiro — a **Programação Linear Inteira (PLI)** é uma extensão da PL.
* **Determinístico vs. Estocástico:** se os dados são conhecidos com certeza, o modelo é determinístico; se envolvem probabilidades, é estocástico.

### 2.3 Problemas típicos de PL

Alguns problemas clássicos aparecem com frequência em provas e aplicações:

* **Problema de Transporte:** determinar a quantidade de bens a enviar de várias origens (fábricas) para vários destinos (revendedores), minimizando o custo total de frete e respeitando oferta e demanda. Não há pontos intermediários de transbordo.
* **Problema da Mistura (ou Dieta):** determinar a combinação proporcional de matérias-primas (ingredientes) para compor um produto final que atenda a especificações (nutricionais ou técnicas) ao menor custo possível.
* **Problema de Mix de Produção:** definir quanto produzir de cada item para maximizar o lucro, respeitando a capacidade dos recursos (horas-máquina, matéria-prima).

### 2.4 Resolução gráfica (duas variáveis)

Para modelos com duas variáveis de decisão, a solução pode ser encontrada graficamente:

1. Trace as retas correspondentes a cada restrição.
2. Identifique a **região viável** (interseção das áreas permitidas).
3. Calcule o valor da função objetivo nos vértices da região viável.
4. O vértice que fornecer o maior valor (em maximização) ou menor valor (em minimização) corresponde à **solução ótima**.

---

## 3. Dualidade

Todo problema de Programação Linear (chamado **primal**) possui um problema associado chamado **dual**. A solução de um pode ser obtida a partir do outro, e ambos fornecem informações complementares sobre o problema.

### 3.1 Regras de conversão primal → dual

| Primal (Maximização) | Dual (Minimização) |
| :--- | :--- |
| **Função objetivo:** $\text{Max } Z = \sum c_j x_j$ | **Função objetivo:** $\text{Min } W = \sum b_i y_i$ |
| **Restrições:** $\sum a_{ij} x_j \leq b_i$ | **Restrições:** $\sum a_{ij} y_i \geq c_j$ |
| **Variáveis:** $x_j \geq 0$ | **Variáveis:** $y_i \geq 0$ |

**Relações fundamentais:**

* O número de variáveis do dual é igual ao número de restrições do primal.
* O número de restrições do dual é igual ao número de variáveis do primal.
* Os coeficientes da função objetivo do primal tornam-se o lado direito das restrições do dual.
* Os termos independentes das restrições do primal tornam-se os coeficientes da função objetivo do dual.
* A matriz de coeficientes é transposta.

### 3.2 Interpretação econômica

As variáveis duais ($y_i$) são chamadas de **preços-sombra** ou **valores marginais**. Elas indicam quanto a função objetivo primal aumentaria (em maximização) se uma unidade adicional do recurso $i$ estivesse disponível, sendo fundamentais para decisões de investimento em capacidade.

### 3.3 Teoremas da dualidade

* **Teorema Fraco da Dualidade:** o valor da função objetivo do primal (maximização) é sempre menor ou igual ao valor da função objetivo do dual (minimização).
* **Teorema Forte da Dualidade:** se ambos os problemas têm solução ótima, os valores ótimos das duas funções objetivo são iguais.
* **Condições de folga complementar:** se uma restrição primal está ativa (sem folga), a variável dual correspondente pode ser positiva; se há folga, a variável dual é zero.

---

## 4. Análise de Sensibilidade

A **Análise de Sensibilidade** estuda como a solução ótima de um modelo de PL se altera quando parâmetros do modelo (coeficientes da função objetivo, termos independentes das restrições e coeficientes técnicos) variam.

### 4.1 Perguntas que a análise de sensibilidade responde

* Qual a faixa de variação de um coeficiente da função objetivo sem que a solução ótima mude?
* Qual o impacto de um aumento ou redução na disponibilidade de um recurso (variação no lado direito de uma restrição)?
* Quais recursos são críticos (restrições ativas) e quais têm folga (recursos não totalmente utilizados)?

### 4.2 Importância prática

Os coeficientes e parâmetros de um modelo são estimativas. A análise de sensibilidade identifica quais parâmetros são **sensíveis** (cuja variação altera significativamente a solução) e quais são **insensíveis** (podem variar dentro de uma faixa sem impacto). Isso permite ao gestor saber onde concentrar esforços de coleta de dados e onde há margem para negociação ou erro.

---

## 5. Resumo das Questões do Simulado

| Questão | Tema | Resposta |
| :--- | :--- | :--- |
| **1** | Tipo de problema: frete entre origens e destinos sem intermediários | **A** — Problema de transporte |
| **2** | Lucro máximo diário da marcenaria com restrição de carpintaria | **C** — 500.000,00 |
| **3** | Modelo com variáveis livres para valores fracionários | **D** — Não inteiro |
| **4** | Problema de composição de ração com especificações nutricionais | **C** — Problema da mistura |
| **5** | Função objetivo para maximização de lucro na fabricação de móveis | **A** — $\text{Max } Z = 500X_1 + 100X_2 + 400X_3$ |
| **6** | Minimização de $f = 4x + 5y$ na região viável | **E** — 11,2 |
| **7** | Principais técnicas da Pesquisa Operacional | **C** — Modelagem matemática, programação linear e análise de sensibilidade |
| **8** | Função objetivo de lucro agrícola por m² (trigo, arroz, milho) | **C** — $\text{Max } f(x) = 0,033x_t + 0,02x_a + 0,01x_m$ |
| **9** | Função objetivo do dual da confeitaria | $\text{Min } w = 8y_1 + 10y_2 + 70y_3$ |
| **10** | Problema da dieta com custo mínimo de \$6,46 | Leite ($x_1$) e Salada ($x_4$), sem Carne ou Peixe |

---

## 6. Questões Complementares

### Questão A
Um agricultor precisa determinar a quantidade ideal de terra para diferentes culturas, com recursos limitados (terra, água, fertilizantes) e retornos distintos por hectare. O objetivo é:
* **Resposta:** **B** — Maximizar o retorno total das culturas.

### Questão B
Função objetivo $Z = x_1 + 2x_2$. Testando o ponto $x_1 = 0$ e $x_2 = 10$:
* **Resposta:** **D** — 20.

### Questão C
Sobre a relação primal-dual:
* **I** — Se o primal é ilimitado, o dual é inviável. *(Verdadeira)*
* **II** — Se o primal é inviável, o dual também é inviável. *(Falsa)*
* **III** — O número de restrições do dual é igual ao número de variáveis do primal. *(Verdadeira)*

* **Resposta:** **A** — I e III, apenas.

---

## 7. Considerações Finais

A Pesquisa Operacional é uma ferramenta essencial para a gestão quantitativa de recursos. Seus pilares — modelagem matemática, programação linear e análise de sensibilidade — permitem transformar problemas complexos em modelos resolvíveis, cujas soluções orientam decisões mais assertivas. A dualidade amplia o poder analítico, oferecendo os preços-sombra que revelam o valor marginal de cada recurso, enquanto a análise de sensibilidade confere robustez à decisão ao indicar quais parâmetros exigem maior atenção.

### Dicas de revisão

1. **Domine a formulação:** variáveis de decisão, função objetivo e restrições são a base de qualquer modelo.
2. **Identifique o tipo de problema pela estrutura:** transporte (origens $\rightarrow$ destinos), mistura (proporções) e mix de produção (lucro com restrições).
3. **Pratique a conversão primal-dual:** transposição de matriz, inversão de desigualdades e troca de coeficientes.
4. **Entenda a interpretação dos preços-sombra:** eles respondem *"quanto vale um recurso adicional?"*.
5. **Atenção às pegadinhas:** *"não inteiro"* $\neq$ *"inteiro"*; leia o enunciado até o fim para não confundir *"correta"* com *"incorreta"*.