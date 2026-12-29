Página 1 — Resumo Rápido (Só o que importa para TI)
Basic Mathematics -> Base de operações, tipos numéricos, regras de negócio, porcentagem e funções para traduzir problemas em código.

Basic Mathematics TI (Bits & Binary) -> Como o hardware guarda dados (bits, bytes, binário, hex, complemento de dois e overflow), base de rede, memória e flags.

Probability and Statistics -> Medir incerteza, analisar métricas (média, variância, distribuições), fazer testes A/B e validar dados em produção.

Linear Algebra -> Trabalhar com vetores e matrizes; motor de jogos/3D, bancos vetoriais, embeddings e redes neurais.

Discrete Mathematics -> Lógica booleana, conjuntos, grafos e combinatória; base direta de bancos de dados, redes, permissões e modelagem de sistemas.

Mathematics for Algorithms -> Notação assintótica (Big O), recorrências e contagem para prever se o código escala ou trava com muitos usuários.

Mathematics for Artificial Intelligence -> Juntar álgebra linear, cálculo e probabilidade para treinar, otimizar e avaliar modelos de ML/IA.

Python Mathematical Tools -> Usar NumPy, SciPy, Matplotlib e SymPy para automatizar cálculos, simular cenários e visualizar dados sem fazer na mão.

Calculus -> Taxa de variação (derivadas) e acúmulo (integrais); usado em otimização de modelos (gradiente descendente) e simulações físicas.

Trigonometry and Analytic Geometry -> Ângulos, distâncias e coordenadas; essencial para gráficos, jogos, mapas/GPS e robótica.

Numerical Methods -> Resolver contas difíceis por aproximação (raízes, interpolação, integração numérica) quando não existe fórmula exata no computador.

Advanced Mathematics for Computing -> Tópicos avançados (criptografia, teoria dos números, teoria da informação) para segurança, compressão e sistemas distribuídos.

Página 2 — Exemplos Práticos para TI
1. Basic Math & Bits/Binary (backend, UI e segurança)
Dinheiro e paginação: usar BigDecimal (ou centavos em long) para preço e % para quebrar listas em páginas.

Hex e flags: cor #1E90FF (1 byte por canal RGB) e permissões em binário (0b101 = leitura + execução).

2. Probability & Statistics (métricas e observabilidade)
Monitoramento: em vez de olhar só a média de latência (que esconde picos), usar percentis (p95, p99) para ver a experiência real do usuário.

Teste A/B: checar se o aumento de conversão no novo layout é real ou apenas acaso.

3. Linear Algebra & Calculus (IA e gráficos)
Recomendação / IA: representar um usuário ou texto como vetor e calcular similaridade por produto escalar.

Treino de modelo: a derivada (gradiente) aponta a direção para diminuir o erro a cada etapa do treinamento.

4. Discrete Math & Algorithms (escala e modelagem)
Grafos: modelar rotas no GPS, amizades em rede social ou dependências entre pacotes/serviços.

Big O: saber a diferença entre um loop simples O(n) e dois loops aninhados O(n²) antes de derrubar o servidor com 100 mil registros.

5. Trigonometry, Numerical Methods & Advanced Math (casos específicos)
Geometria/GPS: calcular a distância entre dois pontos de latitude/longitude em um mapa.

Criptografia: números primos gigantes garantem a segurança de conexões HTTPS (RSA).

Python na prática (NumPy):

Python
import numpy as np

# Similaridade/produto escalar (base de IA e busca vetorial)
v1 = np.array([1, 2, 3])
v2 = np.array([4, 5, 6])
print("Produto escalar:", np.dot(v1, v2))

# Estatística rápida de latência em ms
latencias = np.array([120, 130, 125, 140, 850])
print("Média:", np.mean(latencias), "| p95:", np.percentile(latencias, 95))