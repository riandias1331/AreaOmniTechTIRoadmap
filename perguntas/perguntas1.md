Seção 1: Programação Básica e Avançada (Variáveis, Strings, Bool, Condicionais, Laços, OOP, Estruturas de Dados)
Foco em conceitos fundamentais com twists avançados para alto QI.

Múltipla Escolha: Em Python, qual é o resultado de bool("False")?
a) True
b) False
c) None
d) Erro
Pergunta Aberta: Explique por que variáveis imutáveis (como strings em Python) são preferíveis em programação concorrente, e dê um exemplo de como uma mutabilidade pode causar race conditions em um loop com threads.
Teste Prático (Estilo LeetCode - Fácil/Médio): Escreva uma função em JavaScript que receba uma string e retorne true se ela for um palíndromo (ignorando maiúsculas/minúsculas e espaços), usando apenas condicionais e laços. Exemplo: "A man a plan a canal Panama" → true. Otimize para O(n) tempo.
Múltipla Escolha: Em OOP, qual princípio é violado se uma subclasse de "Animal" (com método "falar()") for forçada a implementar "voar()" mesmo que o animal não voe?
a) Herança
b) Polimorfismo
c) Interface Segregation Principle (ISP)
d) Encapsulamento
Pergunta Aberta: Descreva uma estrutura de dados híbrida que combine uma árvore binária de busca com uma lista ligada para otimizar buscas em dados temporais (ex.: logs de eventos). Justifique a complexidade assintótica para inserção e busca.
Teste Prático (VSCode): Em C#, crie uma classe OOP "Graph" que represente um grafo não direcionado usando um dicionário de listas (adjacência). Implemente um método DFS para detectar ciclos. Teste com um grafo de 5 nós.
Pergunta Aberta: Como booleanos podem ser usados em laços para simular máquinas de estado finitas? Forneça um pseudocódigo para um semáforo de trânsito.
Múltipla Escolha: Qual estrutura de dados é ideal para implementar um cache LRU (Least Recently Used)?
a) Array
b) HashMap + Doubly Linked List
c) Stack
d) Queue

Seção 2: Web (Full Stack MERN)
Cobrindo MongoDB, Express, React, Node.js com cenários reais.

Múltipla Escolha: No React, qual hook é usado para gerenciar efeitos colaterais dependentes de props?
a) useState
b) useEffect
c) useContext
d) useReducer
Pergunta Aberta: Explique como implementar autenticação JWT em uma stack MERN, incluindo refresh tokens para segurança. Discuta potenciais vulnerabilidades como XSS.
Teste Prático (VSCode/LeetCode): Em Node.js/Express, crie uma API RESTful para um blog com endpoints GET/POST para posts (usando MongoDB). Inclua middleware para validação de schema com Joi. Forneça código completo.
Pergunta Aberta: Como otimizar o desempenho de uma aplicação React com lazy loading e code splitting? Dê um exemplo envolvendo rotas.
Múltipla Escolha: Em MongoDB, qual operador é usado para aggregations que envolvem joins entre coleções?
a) $match
b) $lookup
c) $group
d) $sort
Teste Prático: Construa um componente React que fetch dados de uma API (use placeholder como JSONPlaceholder) e renderize uma lista paginada com filtro por busca. Use hooks.
Pergunta Aberta: Discuta trade-offs entre SSR (Server-Side Rendering) e CSR (Client-Side Rendering) em uma app MERN de e-commerce.

Seção 3: Data Science e Data Analyst
Análise de dados, ML básico e insights avançados.

Múltipla Escolha: Em Pandas (Python), qual método remove duplicatas baseadas em colunas específicas?
a) dropna()
b) drop_duplicates(subset=[])
c) unique()
d) groupby()
Pergunta Aberta: Explique o viés de seleção em análise de dados e como mitigá-lo em um dataset de reviews de produtos.
Teste Prático (VSCode): Usando Python (Pandas/NumPy), analise um dataset CSV hipotético de vendas (crie um pequeno se não tiver). Calcule média, mediana e detecte outliers com Z-score. Plote um histograma com Matplotlib.
Pergunta Aberta: Como usar SQL para análise de cohort em um banco de dados de usuários? Forneça uma query exemplo para retenção mensal.
Múltipla Escolha: Qual algoritmo de ML é supervisionado e usado para regressão?
a) K-Means
b) Linear Regression
c) PCA
d) Apriori
Teste Prático (LeetCode-style): Implemente um script Python com Scikit-learn para classificar iris dataset usando KNN. Avalie com cross-validation e explique overfitting.
Pergunta Aberta: Discuta ética em data science: Como lidar com dados enviesados em hiring algorithms?
Múltipla Escolha: Qual ferramenta é comum para visualização interativa em data analysis?
a) Excel
b) Tableau
c) Vim
d) Notepad

Seção 4: Games (Unity)
Conceitos de game dev com C# e Unity engine.

Múltipla Escolha: Em Unity, qual componente gerencia colisões?
a) Transform
b) Collider
c) Animator
d) Canvas
Pergunta Aberta: Explique como implementar pathfinding A* em Unity para um NPC. Discuta heurísticas.
Teste Prático (VSCode/Unity): Escreva um script C# para um player controller em 2D (movimento, pulo). Inclua raycasting para ground check.
Pergunta Aberta: Como otimizar performance em um jogo Unity com muitos objetos (ex.: pooling vs instantiation)?
Múltipla Escolha: Qual é o ciclo de vida de um MonoBehaviour?
a) Awake → Start → Update → FixedUpdate
b) Start → Update → Awake
c) Update → LateUpdate → OnDestroy
d) FixedUpdate → Update → LateUpdate
Teste Prático: Descreva e codifique um sistema de inventory em Unity usando ScriptableObjects.

Seção 5: IA (Inteligência Artificial)
Foco em ML, DL e ética.

Múltipla Escolha: Qual é a função de ativação comum em camadas ocultas de redes neurais?
a) Sigmoid
b) ReLU
c) Linear
d) Softmax
Pergunta Aberta: Explique vanishing gradients e como ResNets resolvem isso.
Teste Prático (VSCode): Usando PyTorch, crie uma rede neural simples para regressão linear. Treine com dados randômicos.
Pergunta Aberta: Discuta aplicações de Reinforcement Learning em games vs robótica.
Múltipla Escolha: Qual modelo é usado para NLP em transformers?
a) CNN
b) RNN
c) Attention Mechanism
d) SVM
Pergunta Aberta: Como mitigar bias em IA generativa como GPT?
Teste Prático: Implemente um algoritmo genético em Python para otimizar uma função (ex.: maximizar x^2 + y^2 com constraints).

Seção 6: Cybersecurity
Conceitos avançados de segurança.

Múltipla Escolha: Qual ataque explora falhas em autenticação de sessão?
a) SQL Injection
b) Session Hijacking
c) DDoS
d) Phishing
Pergunta Aberta: Explique zero-trust architecture e como implementá-la em uma rede corporativa.
Teste Prático: Em Python, escreva um script para detectar vulnerabilidades básicas em uma string SQL (prevenindo injection).
Pergunta Aberta: Discuta criptografia quântica-resistant e por que RSA pode falhar no futuro.
Múltipla Escolha: Qual ferramenta é usada para análise de pacotes?
a) Wireshark
b) Metasploit
c) Nmap
d) Burp Suite
Pergunta Aberta: Como realizar um pentest ético em uma app web?

Seção 7: Cloud (AWS, Azure, GCP)
Serviços e arquiteturas.

Múltipla Escolha: Em AWS, qual serviço é serverless para compute?
a) EC2
b) Lambda
c) S3
d) RDS
Pergunta Aberta: Compare autoscaling em Azure vs GCP. Quando usar cada?
Teste Prático: Descreva um script Terraform para provisionar uma VM no GCP.
Pergunta Aberta: Explique hybrid cloud e benefícios com AWS Outposts.
Múltipla Escolha: Qual é o equivalente ao BigQuery no Azure?
a) Synapse Analytics
b) Cosmos DB
c) Blob Storage
d) Virtual Machines
Pergunta Aberta: Como implementar CI/CD com GitHub Actions e AWS?

Seção 8: Blockchain
Conceitos de crypto e DApps.

Múltipla Escolha: Qual consenso é usado no Bitcoin?
a) Proof of Stake
b) Proof of Work
c) Delegated Proof of Stake
d) Byzantine Fault Tolerance
Pergunta Aberta: Explique smart contracts em Ethereum e potenciais gas optimizations.
Teste Prático: Em Solidity, escreva um contrato simples para um token ERC-20 básico.
Pergunta Aberta: Discuta scalability trilemma e soluções como Layer 2.
Múltipla Escolha: Qual é o propósito de NFTs?
a) Moeda fungível
b) Representar ativos únicos
c) Mineração
d) Exchanges

Seção 9: Mobile
Desenvolvimento para iOS/Android.

Múltipla Escolha: Em Flutter, qual widget é stateful?
a) Text
b) Container
c) StatefulWidget
d) Scaffold
Pergunta Aberta: Compare React Native vs Native (Swift/Kotlin) para performance.
Teste Prático: Em Kotlin, crie uma activity Android com RecyclerView para lista de itens.
Pergunta Aberta: Como lidar com offline storage em apps mobile (ex.: SQLite vs Firebase)?
Múltipla Escolha: Qual framework é cross-platform?
a) SwiftUI
b) Xamarin
c) Jetpack Compose
d) UIKit

Seção 10: Desktop
Desenvolvimento para apps desktop (ex.: Electron, WPF).

Múltipla Escolha: Em Electron, qual API acessa o filesystem?
a) fs (Node.js)
b) DOM
c) Canvas
d) WebGL
Pergunta Aberta: Explique como criar um app desktop cross-platform com .NET MAUI.
Teste Prático: Em C# (WPF), crie uma janela com botão que abre um diálogo de arquivo.
Pergunta Aberta: Trade-offs entre apps nativos desktop vs web-based (ex.: Electron).
Múltipla Escolha: Qual ferramenta para UI em desktop C#?
a) WinForms
b) React
c) Angular
d) Vue

Fim do Simulado! Para correção, pesquise conceitos ou teste códigos. Se precisar de respostas modelo ou expansões, pergunte. Boa sorte!