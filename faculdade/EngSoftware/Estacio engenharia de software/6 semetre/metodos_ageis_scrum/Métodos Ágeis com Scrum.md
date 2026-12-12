# Manifesto Ágil e Métodos Ágeis — Guia de Estudos Organizado
# Manifesto Ágil e Métodos Ágeis — Guia de Estudos

## Introdução

Os métodos ágeis transformaram a forma como equipes desenvolvem software e gerenciam projetos. Em vez de processos rígidos e documentação excessiva, priorizam colaboração, entregas frequentes e adaptação a mudanças.

Este guia reúne os principais conceitos cobrados na disciplina — o Manifesto Ágil, o Scrum (valores, pilares e eventos), o *Extreme Programming* (XP), o Kanban e princípios *Lean* —, além de resumos das questões de simulado e prova para revisão.

---

## 1. Manifesto Ágil: a base de tudo

Publicado em 2001, o Manifesto Ágil estabelece quatro valores fundamentais:

1. **Indivíduos e interações** mais que processos e ferramentas.
2. **Software em funcionamento** mais que documentação abrangente.
3. **Colaboração com o cliente** mais que negociação de contratos.
4. **Responder a mudanças** mais que seguir um plano.

Esses valores orientam todas as metodologias ágeis. O Scrum, o XP e o Kanban são *frameworks* e abordagens que aderem a esses princípios, acrescentando práticas e papéis próprios.

---

## 2. Scrum: framework para projetos complexos

O Scrum é um *framework* leve, simples de entender, porém complexo de aplicar, voltado à gestão de projetos complexos. Ele se baseia no **empirismo** — a ideia de que o conhecimento vem da experiência e da tomada de decisões com base no que se observa.

### 2.1 Pilares do Scrum

Três pilares sustentam o empirismo:

* **Transparência:** o processo e o trabalho devem ser visíveis a todos os envolvidos.
* **Inspeção:** os artefatos e o progresso devem ser inspecionados frequentemente.
* **Adaptação:** se algo estiver fora do esperado, o processo deve ser ajustado o quanto antes.

> **Atenção:** **Adaptação** é um *pilar*, não um *valor*. Essa confusão é comum em provas.

### 2.2 Valores do Scrum

O *Scrum Team* deve incorporar cinco valores:

* Compromisso
* Coragem
* Foco
* Abertura
* Respeito

> **Atenção:** **Empatia** não é um valor do Scrum — um erro clássico em questões de múltipla escolha.

### 2.3 Eventos do Scrum

Os eventos têm duração máxima definida (*time-box*) para evitar reuniões intermináveis:

| Evento | Propósito | Duração máxima (Sprint de 1 mês) |
| :--- | :--- | :--- |
| **Sprint** | Contêiner de todos os eventos | 1 mês |
| **Sprint Planning** | Planejar o trabalho da *Sprint* | 8 horas |
| **Daily Scrum** | Sincronizar o trabalho diário | 15 minutos |
| **Sprint Review** | Inspecionar o incremento ao fim da *Sprint* | 4 horas |
| **Sprint Retrospective** | Inspecionar o processo e planejar melhorias | 3 horas |

A *Daily Scrum* é realizada sempre no mesmo horário e local porque a **consistência reduz a complexidade**: cria uma rotina previsível, elimina a necessidade de negociar horários e mantém o foco no progresso em direção ao objetivo da *Sprint*.

### 2.4 Papéis e responsabilidades

* **Product Owner:** único responsável pelo *Product Backlog* — conteúdo, disponibilidade e ordenação/priorização para maximizar o valor.
* **Scrum Master:** promove e apoia o Scrum, ajudando a equipe, o *Product Owner* e a organização a adotarem as práticas ágeis.
* **Developers:** criam o incremento e podem colaborar na refinação técnica dos itens.

### 2.5 Scrum Poker

Técnica de estimativa colaborativa. A afirmação de que *"somente os developers participam do processo de estimativa"* é **falsa**: a estimativa é colaborativa e pode envolver todos os membros do *Scrum Team*.

---

## 3. Extreme Programming (XP)

O XP é uma metodologia ágil que se destaca pela abordagem estruturada e colaborativa no desenvolvimento de software.

### 3.1 Papéis no XP

Os papéis (*Cliente*, *Programador*, *Tester*, *Tracker*, *Coach* e *Gestor*) existem para manter o equilíbrio entre as responsabilidades da equipe, distribuindo funções técnicas, de negócio e de acompanhamento sem hierarquias rígidas.

O **Coach** tem conhecimento técnico e do software, ajuda a equipe, facilita reuniões e é o guardião dos valores do método XP.

### 3.2 Práticas e conceitos do XP

* **História de Usuário:** forma ágil e simples de descrever o que o usuário precisa e o valor que isso traz.
* **Refatoração (*Refactoring*):** melhoria da estrutura interna do código (eliminar duplicações, simplificar funções) sem alterar o comportamento externo do sistema.
* **Programação em Par (*Pair Programming*):** dois desenvolvedores trabalhando juntos no mesmo código.
* **Ritmo Sustentável (*Sustainable Pace*):** evitar sobrecarga e manter cadência saudável de trabalho.
* **Pequenas Entregas:** disponibilização frequente de incrementos funcionais e testados.
* **Metáforas:** visão comum sobre a arquitetura ou o funcionamento do sistema.
* **Jogo de Planejamento:** técnica de planejamento e estimativa de esforços/entregas.

---

## 4. Kanban e pensamento Lean

### 4.1 Valores do Kanban

Segundo David J. Anderson, o Kanban possui nove valores: **Transparência**, **Equilíbrio**, **Colaboração**, **Foco no cliente**, **Fluxo**, **Liderança**, **Compreensão**, **Acordo** e **Respeito**.

**Gestão de Riscos** não é um valor do Kanban — embora seja uma prática importante na gestão de projetos em geral.

### 4.2 Decidir o mais tarde possível (Set-Based Design)

No pensamento ágil e *Lean*, manter várias opções em aberto antes de uma decisão definitiva permite recolher mais informações, reduzir incertezas, explorar diferentes perspectivas da equipe e evitar compromissos prematuros que gerariam retrabalho ou soluções subótimas.

### 4.3 Stewardship (administração)

O princípio de *stewardship* foca no cuidado genuíno, na responsabilidade e no compromisso com o sucesso e com a entrega de valor do projeto — em vez de uma postura autoritária ou de mera cobrança sobre a equipe.

---

## 5. Desafios na adoção de métodos ágeis

Segundo a 15ª edição da pesquisa *State of Agile*, o maior obstáculo na adoção dos métodos ágeis são **processos e práticas inconsistentes entre as equipes**.

---

## 6. Resumo das questões do simulado

| Questão | Tema | Resposta |
| :--- | :--- | :--- |
| **1** | Papel do *Coach* no XP | **C** — Conhecimento técnico, ajuda à equipe, facilita reuniões, guardião dos valores |
| **2** | Base do Scrum | **B** — Empirismo |
| **3** | Valor que não é do Scrum | **C** — Empatia |
| **4** | Pilares do Scrum | **C** — Inspeção, Transparência e Adaptação |
| **5** | Item que NÃO é valor do Scrum | **D** — Adaptação (é pilar) |
| **6** | Evento que inspeciona o incremento | **B** — Reunião de Revisão |
| **7** | Framework para projetos complexos | **A** — SCRUM |
| **8** | Pilares do Scrum | **B** — Adaptação, Transparência e Inspeção |
| **9** | Scrum Poker (falsa) | **A** — *"Somente developers participam"* |
| **10** | Maior obstáculo (*State of Agile*) | **A** — Processos e práticas inconsistentes |

---

## 7. Resumo das questões da prova

| Questão | Tema | Resposta |
| :--- | :--- | :--- |
| **1** | História de Usuário (XP) | **B** |
| **2** | Refatoração | **C** |
| **3** | Daily Scrum (mesmo horário/local) | **B** — Consistência reduz complexidade |
| **4** | Partes interessadas (Vargas) | **B** — Risco de ameaças e perda de oportunidades |
| **5** | Papéis no XP | **A** — Equilíbrio entre responsabilidades |
| **6** | Responsável pelo *Product Backlog* | **B** — *Product Owner* |
| **7** | Duração máxima da *Sprint Review* | **B** — 4 horas (*Sprint* de 1 mês) |
| **8** | Valores do Kanban | **D** — I, II, III e V |
| **9** | Muitas opções na decisão | **B** — Decidir o mais tarde possível |
| **10** | Stewardship | **B** — Responsabilidade e compromisso com o valor |


## 1. Tópicos da Disciplina

* Manifesto Ágil
* Framework (conceito e definição)
* Eventos Scrum
* Valores do Scrum (respeito, coragem, foco etc.)
* Extreme Programming (XP): papéis e práticas
* Kanban: valores
* Pensamento Lean (*Set-Based Design* / decidir o mais tarde possível)
* Pesquisa *State of Agile* (15ª edição)

---

## 2. Simulado — Métodos Ágeis com Scrum (Questões 1 a 10)

### Questão 1 — Papel do Coach no XP
* **Pergunta:** No método XP, os objetivos do Coach são:
* **Resposta (C):** O coach tem conhecimento técnico e do software que está sendo desenvolvido, deve ser capaz de ajudar a equipe, facilitar reuniões e ser o guardião dos valores do método XP.

---

### Questão 2 — Base do Scrum
* **Pergunta:** O Scrum é baseado em:
* **Resposta (B):** Empirismo.

---

### Questão 3 — Valores do Scrum (Exceção)
* **Pergunta:** Qual das opções abaixo não constitui um valor do Scrum?
* **Resposta (C):** Empatia.

---

### Questão 4 — Pilares do Scrum
* **Pergunta:** Os três pilares do Scrum são:
* **Resposta (C):** Inspeção, Transparência e Adaptação.

---

### Questão 5 — Valores do Scrum (Exceção)
* **Pergunta:** Qual item abaixo NÃO é um valor do Scrum?
* **Resposta (D):** Adaptação.
* **Observação:** Adaptação é um pilar do Scrum, não um valor. Os valores do Scrum são: compromisso, coragem, foco, abertura e respeito.

---

### Questão 6 — Evento Scrum de Inspeção do Incremento
* **Pergunta:** Qual evento Scrum tem o propósito de inspecionar o incremento do produto ao fim da sprint?
* **Resposta (B):** Reunião de Revisão (*Sprint Review*).

---

### Questão 7 — Framework para Projetos Complexos
* **Pergunta:** O Framework _____ pode ser usado para a gestão de projetos complexos, sendo leve e simples de entender, porém complexo de se aplicar.
* **Resposta (A):** SCRUM.

---

### Questão 8 — Pilares do Scrum
* **Pergunta:** São pilares do SCRUM:
* **Resposta (B):** Adaptação, Transparência e Inspeção.

---

### Questão 9 — Scrum Poker (Falsa)
* **Pergunta:** Qual das alternativas sobre o Scrum Poker é FALSA?
* **Resposta (A):** Somente os developers participam do processo de estimativa do Scrum Poker.
* **Por que é falsa:** No Scrum Poker, a estimativa é colaborativa e pode envolver todos os membros do Scrum Team (incluindo Product Owner e Scrum Master), não apenas os *developers*.

---

### Questão 10 — Maior Obstáculo na Adoção de Métodos Ágeis
* **Pergunta:** Segundo a 15ª edição da pesquisa *State of Agile*, qual é o maior obstáculo na adoção dos métodos ágeis?
* **Resposta (A):** Processos e práticas inconsistentes entre as equipes.

---

## 3. Gabarito Comentado — Prova (Questões 1 a 10)

### Questão 1 — História de Usuário (XP)
* **Alternativa correta:** **B** — História de Usuário.
* **Resumo:** Forma ágil e simples (no XP) de descrever o que o usuário precisa e o valor que isso traz.

---

### Questão 2 — Refatoração
* **Alternativa correta:** **C** — Refatoração.
* **Por que a C está correta?** A Refatoração (*Refactoring*) consiste em melhorar a estrutura interna do código-fonte (como eliminar código duplicado, simplificar funções ou melhorar a clareza) sem alterar o comportamento externo do sistema, garantindo maior qualidade e facilidade de manutenção ao longo do tempo.
* **Por que as demais estão incorretas:**
  * **A — Jogo de Planejamento:** técnica de planejamento e estimativa de esforços/entregas.
  * **B — Ritmo Sustentável:** prática para evitar sobrecarga e manter uma cadência de trabalho saudável a longo prazo.
  * **D — Metáforas:** forma de compartilhar uma visão comum sobre a arquitetura ou o funcionamento do sistema.
  * **E — Pequenas Entregas:** disponibilização frequente de incrementos funcionais e testados.

---

### Questão 3 — Daily Scrum (Mesmo Horário e Local)
* **Alternativa correta:** **B** — A consistência reduz a complexidade.
* **Por que a B está correta?** No Scrum, manter sempre o mesmo horário e local para a *Daily Scrum* cria uma rotina previsível e simples para a equipe. Quando não há necessidade de negociar horários ou procurar salas todos os dias, a complexidade operacional diminui e o foco mantém-se no plano de trabalho e no progresso em direção ao objetivo da Sprint.
* **Por que as demais estão incorretas:**
  * **A e D:** focam-se apenas na logística de reservas, o que não é o fundamento ágil da prática.
  * **C:** é falso — a *Daily Scrum* é um evento focado na equipe de desenvolvimento para sincronizar o trabalho diário, não uma exigência arbitrária do *Product Owner*.
  * **E:** trata de uma conveniência de calendário, e não do princípio de consistência que reduz atritos e complexidade no dia a dia.

---

### Questão 4 — Princípio das Partes Interessadas (Vargas)
* **Alternativa correta:** **B** — Se você não se envolver com elas, poderá criar ameaças e perder oportunidades para otimizar os resultados nos quais você deve se concentrar para entregar valor.
* **Por que a B está correta?** O envolvimento efetivo com as partes interessadas (*stakeholders*) permite compreender expectativas, alinhar prioridades e identificar riscos mais cedo. Sem esse contato próximo, surgem pontos cegos ("ameaças") e deixam-se escapar melhorias ou ajustes que maximizam o valor entregue ao longo do projeto.
* **Por que as demais estão incorretas:**
  * **A e C:** são extremas e incorretas — é possível recolher requisitos iniciais ou esboçar o *Product Backlog* sem envolvimento pleno, mas isso torna as decisões frágeis e desconectadas do valor real.
  * **D:** apresenta uma fatalidade absoluta ("irá fracassar"), quando o princípio aponta para riscos e perda de oportunidades de otimização.
  * **E:** foca-se apenas numa etapa pontual de homologação, ignorando a colaboração contínua e a otimização de resultados.

---

### Questão 5 — Papéis no XP
* **Alternativa correta:** **A** — Os papéis têm como objetivo manter o equilíbrio entre as responsabilidades da equipe.
* **Por que a A está correta?** No *Extreme Programming* (XP), os papéis definidos para os membros da equipe (como Cliente, Programador, *Tester*, *Tracker*, *Coach* e Gestor) existem para distribuir claramente as funções técnicas, de negócio e de acompanhamento, garantindo um equilíbrio saudável entre as responsabilidades dentro do projeto sem hierarquias rígidas.
* **Por que as demais estão incorretas:**
  * **B — Formação de pares:** diz respeito à prática específica de Programação em Par (*Pair Programming*), e não ao objetivo geral dos papéis da equipe.
  * **C — Alternância de papéis:** não existe alternância de papéis entre programador e cliente; o cliente representa o negócio e define prioridades, enquanto os programadores implementam o sistema.
  * **D — Testar e recolher feedback:** são práticas específicas do XP (como TDD e *feedback* contínuo), não a definição do propósito global dos papéis.
  * **E — Ritmo constante:** corresponde à prática de Ritmo Sustentável (*Sustainable Pace*), e não aos papéis.

---

### Questão 6 — Responsável pelo Product Backlog
* **Alternativa correta:** **B** — *Product Owner*.
* **Por que a B está correta?** No Scrum, o *Product Owner* é o único responsável pela gestão eficaz do *Product Backlog* — incluindo a definição clara dos itens, a respectiva ordenação/priorização para maximizar o valor do produto e garantir que o Backlog seja visível, transparente e compreendido por todos.
* **Por que as demais estão incorretas:**
  * **A — Scrum Master:** é responsável por promover e apoiar o Scrum conforme definido no Guia Scrum, ajudando a equipe, o *Product Owner* e a organização a adotarem as práticas ágeis.
  * **C, D e E — Product Manager, Developers e Product Executive Officer:** não são o papel designado no Scrum como o responsável único pelo *Product Backlog* (os *Developers* criam o incremento e podem colaborar na refinação técnica, mas quem responde pelo *Product Backlog* é o *Product Owner*).

---

### Questão 7 — Duração Máxima da Sprint Review
* **Alternativa correta:** **B** — Quatro horas para uma sprint de um mês. Para sprints mais curtas, geralmente é mais curta.
* **Por que a B está correta?** No Guia Scrum, a *Sprint Review* tem uma duração máxima de quatro horas para uma Sprint de um mês. Quando as Sprints são mais curtas (por exemplo, de uma ou duas semanas), a reunião costuma ser proporcionalmente mais curta, mantendo o foco na inspeção do incremento e na adaptação do *Product Backlog* com as partes interessadas.
* **Por que as demais estão incorretas:**
  * **A — Duas horas:** não é o limite máximo padrão para uma Sprint de um mês (embora possa ser o tempo usado em Sprints de duas semanas).
  * **C — O tempo que for necessário:** os eventos do Scrum têm *time-box* (duração máxima definida) para evitar reuniões intermináveis.
  * **D — Um dia:** excede amplamente o limite de quatro horas estabelecido para a *Sprint Review*.
  * **E — Quatro horas ou mais, conforme necessário:** quatro horas é o máximo para uma Sprint de um mês, não um mínimo extensível.

---

### Questão 8 — Valores do Kanban
* **Alternativa correta:** **D** — As respostas I, II, III e V estão corretas.
* **Por que a D está correta?** De acordo com o Método Kanban (sistematizado por David J. Anderson), existem 9 valores fundamentais que orientam a cultura e a aplicação do método: Transparência (I), Equilíbrio (II), Colaboração (III), Foco no cliente (V), Fluxo, Liderança, Compreensão, Acordo e Respeito.
* **Por que o item IV (Gestão de Riscos) está incorreto:** Embora a gestão de riscos seja uma prática importante na gestão de projetos, ela não faz parte da lista oficial dos valores do Kanban (ao contrário de Transparência, Equilíbrio, Colaboração e Foco no cliente).

---

### Questão 9 — Muitas Opções na Tomada de Decisão
* **Alternativa correta:** **B**
* **Por que a B está correta?** No pensamento ágil e Lean (*Decidir o mais tarde possível* / *Set-Based Design*), manter várias opções em aberto antes de tomar uma decisão definitiva permite recolher mais informações, reduzir incertezas, explorar diferentes perspectivas da equipe e evitar compromissos prematuros que poderiam gerar retrabalho ou soluções subótimas.

---

### Questão 10 — Princípio de Stewardship (Administração)
* **Alternativa correta:** **B** — Você precisa se preocupar com o projeto e se sentir responsável e comprometido em entregar valor para o projeto.
* **Por que a B está correta?** O princípio de administração/gestão (*stewardship*) foca-se no cuidado genuíno, na responsabilidade e no compromisso com o sucesso e com a entrega de valor do projeto, em vez de uma postura autoritária ou de mera cobrança sobre a equipe.
* **Por que as demais estão incorretas:**
  * **A:** Trata de advertir/chamar a atenção da equipe, o que não captura o sentido de responsabilidade e compromisso com a entrega de valor do projeto.
  * **C:** Implica exigir obediência/atenção de terceiros, em vez de assumir a própria responsabilidade e compromisso com o projeto.
  * **D:** Limita-se ao acompanhamento do desempenho da equipe, deixando de fora o compromisso abrangente com o projeto e o valor entregue.
  * **E:** Desloca o foco para valores que a equipe deve incorporar, quando a questão trata da postura diligente e comprometida do administrador em relação ao projeto.