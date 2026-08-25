# 🧩 Modelagem de Sistemas com UML

## Índice
1. [Introdução](#introdução)
2. [História da UML](#história-da-uml)
3. [Por que usar UML](#por-que-usar-uml)
4. [Conceitos Fundamentais](#conceitos-fundamentais)
5. [Diagramas UML](#diagramas-uml)
   - [Estruturais](#diagramas-estruturais)
   - [Comportamentais](#diagramas-comportamentais)
   - [Implementação](#diagramas-de-implementação)
6. [UML no Ciclo de Vida de Software](#uml-no-ciclo-de-vida-de-software)
7. [Boas Práticas](#boas-práticas)
8. [Padrões de Projeto básicos](#padrões-de-projeto-básicos)
9. [Estudo de Caso Prático](#estudo-de-caso-prático)
10. [Exercícios](#exercícios)
11. [Referências e Recursos](#referências-e-recursos)

---

## Introdução

A UML (Unified Modeling Language) é uma linguagem padrão para a modelagem visual de sistemas de software. Ela ajuda analistas, arquitetos e desenvolvedores a descrever, especificar, projetar e documentar artefatos de sistemas.

### Objetivos principais
- Capturar requisitos e regras de negócio
- Visualizar arquitetura do sistema
- Reduzir ambiguidades entre time técnico e stakeholder
- Orientar implementação e testes

---

## História da UML

- Criada em 1997 por Grady Booch, Ivar Jacobson e James Rumbaugh ("The Three Amigos") na Rational Software.
- Em 1997, adotada pela OMG (Object Management Group) como padrão.
- Evoluções: UML 1.x → UML 2.x (2005) → atualizações constantes até o presente.

---

## Por que usar UML

- Comunicação mais rápida e visual entre equipes.
- Documentação viva do sistema em desenvolvimento.
- Facilita entendimento do domínio e tomadas de decisão.
- Base para análise de impacto e mudanças.

---

## Conceitos Fundamentais

### Elementos básicos
- **Ator**: quem interage com o sistema (usuário ou outro sistema).
- **Caso de Uso**: funcionalidade visível pelo usuário.
- **Classe**: tipo de objeto com atributos e métodos.
- **Objeto/Instância**: exemplo concreto de uma classe.
- **Pacote**: agrupamento de elementos relacionados.
- **Interface**: contrato de operação.

### UML e Orientação a Objetos
- Classes encapsulam estado (atributos) e comportamento (métodos).
- Herança, associação, agregação e composição representam relações.
- Abstração e modularidade.

---

## Diagramas UML

### Diagramas Estruturais

1. **Diagrama de Classes**
   - Classes, atributos, métodos, visibilidade, relacionamentos.
   - Exemplo: `Cliente`, `Pedido`, `Produto`, `NF`.

2. **Diagrama de Objetos**
   - Instâncias e valores específicos.
   - Mostra estado do sistema em um momento.

3. **Diagrama de Componentes**
   - Módulos de alto nível (API, banco, serviço).

4. **Diagrama de Implantação**
   - Nós físicos (servidores, containers) e artefatos.

5. **Diagrama de Pacotes**
   - Organização de subsistemas/libraries

### Diagramas Comportamentais

1. **Diagrama de Casos de Uso**
   - Ator + casos de uso + relacionamentos (include/extend).

2. **Diagrama de Sequência**
   - Interação temporal entre objetos.
   - Fluxo de mensagens, retorno, ativação.

3. **Diagrama de Colaboração (Comunicação)**
   - Foco em relações e números de mensagem.

4. **Diagrama de Atividades**
   - Fluxo de trabalho, decisões, paralelismo.

5. **Diagrama de Estado (Máquina de Estados)**
   - Estados, eventos, transições, ações.

### Diagramas de Implementação

1. **Diagrama de Componentes** (repetido com foco em código).
2. **Diagrama de Implantação** (arquitetura de runtime).

---

## UML no Ciclo de Vida de Software

- Requisitos: Use casos, atividades e eventos.
- Análise: Diagrama de classes e pacotes.
- Projeto: Sequência, colaboração, estados.
- Implementação: Componentes, implantação.
- Validação: Casos de uso e cenários de sequência.
- Manutenção: Atualizar diagramas com mudanças.

---

## Boas Práticas

- Comece simples, evolua gradualmente.
- Pare de modelar quando já não agrega valor (pragmatismo).
- Use nomes claros e consistentes.
- Evite excesso de detalhes em diagramas iniciais.
- Documente decisões de arquitetura (linhas de artefato).
- Conecte diagramas com rastreabilidade (requisitos → casos de uso → classes).

---

## Padrões de Projeto Básicos

- **Singleton**: instância única.
- **Factory Method**: criação de objetos desacoplada.
- **Observer**: notificações em eventos.
- **Strategy**: intercambialidade de algoritmos.
- **Decorator**: adição de comportamentos dinamicamente.

> Lembre-se: UML auxilia a comunicar onde aplicar padrões em vez de ser a implementação final.

---

## Estudo de Caso Prático

### Projeto: Sistema de Vendas Online

1. Identificar atores: Cliente, Admin, Sistema de Pagamento.
2. Casos de uso principais: Comprar produto, Gerenciar catálogo, Processar pagamento, Ver relatórios.
3. Diagrama de classes mínimo:
   - `Cliente`, `Produto`, `Carrinho`, `Pedido`, `Pagamento`, `NotaFiscal`.
4. Diagrama de sequência para fluxo de compra:
   - Cliente → Sistema → Estoque → Pagamento → Pedido → NF.
5. Diagrama de estados de pedido:
   - `Novo` → `Em processamento` → `Pago` → `Enviado` → `Entrega concluída`.

---

## Exercícios

### 1. Identificação
- Leia o cenário: "Usuário realiza login e faz pedido".
- Desenhe: Diagrama de caso de uso, classes básicas e sequência de mensagem.

### 2. Transformação
- CSV para pedidos: transformo em diagrama de atividades de importação.

### 3. Relações de Classe
- Crie modelo de classes para biblioteca com `Livro`, `Autor`, `Empréstimo`, `Usuário`.
- Identifique agregação/composição.

### 4. Estados
- Defina diagrama de estados para `Tarefa` com estados: `Aberta`, `Em andamento`, `Aguardando`, `Concluída`, `Cancelada`.

### 5. Reforço de Design Pattern (bônus)
- Modele um tema de notificação usando Observer com classes `Assinante`, `Notificador`, `Evento`.

---

## Referências e Recursos

- UML 2.5 Specification (OMG)
- "UML Distilled" (Martin Fowler)
- PlantUML (ferramenta prática)
- Draw.io / Lucidchart / Visual Paradigm.

---

## Conclusão

UML é uma linguagem de modelagem essencial para profissionalizar análises e projetos. Com prática em diagramas e estudo de casos, você melhora sua comunicação e qualidade do software rapidamente.

**Dica final**: tenha uma visão de duas camadas — negócio vs solução — e use diagramas como contratos entre elas.

Resumo de Revisão: Modelagem de Sistemas e UML
1. Desvantagem da Arquitetura em Camadas
Pergunta: Qual alternativa apresenta uma desvantagem do uso de camadas no desenvolvimento?
Resposta: Aumenta o número de classes do sistema.

Justificativa: O uso de camadas exige a criação de objetos intermediários (como DTOs) e interfaces para manter o isolamento, o que pode gerar um código "boilerplate" volumoso.

2. Identificação de Atores e Funcionalidades
Pergunta: Qual diagrama visa identificar os atores que utilizarão o software e as funcionalidades que ele disponibilizará?
Resposta: Diagrama de Casos de Uso.

Justificativa: É o diagrama focado no comportamento externo, mostrando "quem" (Atores) faz "o quê" (Casos de Uso).

3. Requisitos Funcionais vs. Não Funcionais
Pergunta: Classificação de requisitos em um sistema de alocação de turmas.
Resposta: * Funcionais: Cadastro de turmas/salas, emissão de relatórios.

Não Funcionais: Compatibilidade com navegadores/smartphones, uso da linguagem Java, tempo de resposta (desempenho).

4. Comunicação com Clientes e Usuários
Pergunta: Quais diagramas são úteis para determinar recursos necessários e facilitar a comunicação com usuários, sem descrever mecanismos internos?
Resposta: Diagrama de Caso de Uso.

Justificativa: Ele trata o sistema como uma "caixa preta", sendo ideal para alinhar expectativas com stakeholders não técnicos.

5. Tipos de Diagrama de Interação
Pergunta: Quais são os dois tipos principais de diagrama de interação?
Resposta: Diagrama de Sequência e Diagrama de Comunicação.

Justificativa: O de Sequência foca no tempo, enquanto o de Comunicação foca na estrutura de ligações entre objetos.

6. Violação de Princípios (SOLID/GRASP)
Pergunta: Qual princípio é violado ao implementar Interface, Lógica de Negócio e Acesso a Dados em um único módulo?
Resposta: Princípio da Responsabilidade Única (SRP).

Justificativa: O SRP dita que uma classe deve ter apenas um motivo para mudar. Misturar camadas cria múltiplas responsabilidades em um só lugar.

7. Relação de Associação
Pergunta: Qual afirmação NÃO diz respeito à relação de associação no diagrama de classes?
Resposta: "Numa associação, um valor de multiplicidade indica como os objetos se relacionam consigo mesmo."

Justificativa: A multiplicidade indica a quantidade de instâncias de uma classe vinculadas a outra, e não uma relação de auto-referência obrigatória.

8. Verdades e Falsidades sobre Design Patterns
Pergunta: Assinale a afirmativa falsa sobre padrões de projeto.
Resposta: "Um padrão não pode ser adaptado ao ser aplicado em um problema específico."

Justificativa: Padrões são templates flexíveis e devem ser adaptados conforme o contexto do projeto.

9. Objetivo do Diagrama de Sequência
Pergunta: Qual o objetivo primordial do diagrama de sequência?
Resposta: Mostrar como os objetos do sistema se comunicam através de mensagens em ordem temporal.

Justificativa: Sua característica principal é a linha de tempo (vertical) que dita a ordem dos eventos.

10. Visibilidade de Atributos
Pergunta: O que é a visibilidade de um atributo no diagrama de classes?
Resposta: A visibilidade de um atributo indica o seu nível de acesso.

Justificativa: Define quem pode acessar o dado (Público +, Privado -, Protegido #), garantindo o encapsulamento.