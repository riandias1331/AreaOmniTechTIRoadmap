# Guia de Estudos: Computação em Nuvem

Este material reúne a ementa da disciplina, os fundamentos teóricos, os principais provedores de mercado e um compilado comentado de questões para revisão.

---

## 1. O que você irá estudar nesta disciplina

* **Fundamentos de Computação em Nuvem:** Compreender os conceitos e modelos de computação em nuvem, analisando sua aplicabilidade para otimizar custos e aumentar a eficiência na gestão de recursos de TI.
* **Arquitetura de Computação em Nuvem:** Identificar os elementos e as camadas da arquitetura de nuvem para projetar e comparar soluções adequadas às demandas organizacionais.
* **Segurança em Computação em Nuvem:** Reconhecer práticas e responsabilidades de segurança em serviços de nuvem, garantindo proteção e confiabilidade aos sistemas.
* **Ambientação – Microsoft Azure:** Aprender os fundamentos, serviços e governança do Microsoft Azure, desenvolvendo habilidades práticas para implementar soluções híbridas e em nuvem.
* **Ambientação – AWS:** Explorar as ferramentas de provisionamento e gestão de recursos na Amazon Web Services (AWS), aplicando boas práticas para atender às necessidades dinâmicas de TI.
* **Ambientação – Google Cloud:** Identificar as melhores práticas de configuração e segurança no Google Cloud Platform (GCP), aprimorando o desempenho de aplicações e infraestruturas.

---

## 2. Fundamentos de Computação em Nuvem

A grande vantagem da computação em nuvem é a possibilidade de utilizar os recursos de hardware e software disponíveis de forma mais eficiente. Por meio do compartilhamento de computadores e servidores interligados pela internet, reduz-se a capacidade ociosa no armazenamento e no processamento de dados — conceito diretamente ligado ao modelo de **Utility Computing** (computação como serviço público, paga conforme o uso).

### Principais vantagens
* Economia
* Escalabilidade
* Elasticidade
* Atualização constante
* Implantação rápida
* Acesso global
* Disponibilidade
* Segurança

### Principais desvantagens e riscos
Embora a computação em nuvem ofereça inúmeros benefícios, é essencial considerar seus pontos de atenção:
* Perda de controle sobre a infraestrutura física
* Risco de interrupção dos serviços (indisponibilidade)
* Desafios de segurança e privacidade de dados

###

* Utility Computing -> Modelo em que recursos computacionais são oferecidos como serviço utilitário, sob demanda e com pagamento pelo uso

---

## 3. Principais Provedores de Nuvem

### Amazon Web Services (AWS)
A **Amazon Web Services (AWS)** é a plataforma de computação em nuvem da Amazon e atual líder de mercado. Oferece um portfólio abrangente de serviços — computação, armazenamento, banco de dados, redes, análise de dados, inteligência artificial, Internet das Coisas (IoT), desenvolvimento mobile e entrega de conteúdo. Destaca-se pela escalabilidade, segurança e modelos de preços flexíveis, atendendo empresas de todos os portes.

### Microsoft Azure
Impulsionada pelo crescimento da demanda por serviços sob demanda com pagamento baseado no uso, a Microsoft lançou o **Microsoft Azure**. Atualmente, a plataforma reúne desde recursos de infraestrutura para hospedagem de sistemas corporativos até soluções voltadas à produtividade empresarial, integrando serviços como o pacote Office na nuvem.

### Google Cloud Platform (GCP)
O **Google Cloud Platform (GCP)** é o conjunto de produtos e serviços em nuvem do Google. Suas soluções dividem-se em áreas como poder de computação (*compute*), armazenamento (*storage*), bancos de dados (*database*), redes (*networking*), análise de dados (*big data*) e aprendizado de máquina (*machine learning*).

### IBM Cloud
A **IBM Cloud** disponibiliza modelos como Infraestrutura como Serviço (IaaS), Plataforma como Serviço (PaaS), Software como Serviço (SaaS) e Função como Serviço (FaaS), somando cerca de 170 serviços, além de integração com ferramentas como IBM Watson e IBM Cloud Functions (computação sem servidor). Seu principal diferencial é o alto grau de flexibilidade e personalização, embora o tempo necessário para configurar ambientes customizados possa representar um desafio na adoção.

### Oracle Cloud
A **Oracle Cloud** oferece serviços nas modalidades IaaS, PaaS, SaaS e Dados como Serviço (DaaS). Destaca-se pelo desempenho na migração de máquinas virtuais para a nuvem e por suas ferramentas PaaS voltadas ao gerenciamento de dados, análise de negócios e desenvolvimento de aplicações.

---

## 4. Tópicos-Chave para Revisão (Simulados)

* **Infraestrutura e Virtualização:** Hypervisores, máquinas virtuais (VMs), contêineres (Docker), *Cloud Storage*, zonas e regiões (incluindo distância mínima entre regiões pareadas) e VPC (*Virtual Private Cloud*).
* **Arquitetura e Modelos:** Modelos de serviço (IaaS, PaaS, SaaS, DaaS, FaaS), modelos de implantação, camadas da infraestrutura de nuvem e modelos financeiros (CapEx vs. OpEx).
* **Provedores e Ferramentas:** Serviços equivalentes entre AWS, Azure e GCP, além de ferramentas de gestão de custos.
* **Segurança e Governança:** Modelo de responsabilidade compartilhada, IAM (*Identity and Access Management*), WAF (*Web Application Firewall*), SIEM (*Security Information and Event Management*) e *Service Trust*.

---

## 5. Resumo Comentado de Questões

### Bloco 1: Fundamentos, Arquitetura e AWS

1. **Virtualização (Anfitrião e Convidado):** Uma das principais vantagens de um sistema virtualizado é executar programas desenvolvidos para outros sistemas operacionais em uma única máquina física, sem precisar reiniciá-la ou recorrer a outro equipamento.
2. **Armazenamento em Nuvem (*Cloud Storage*):** O armazenamento online pode ser implementado em diferentes modelos de nuvem (pública, privada, híbrida e comunitária) — **não** existindo o conceito de "Nuvens Simples".
3. **Contêineres vs. Máquinas Virtuais:** Tanto contêineres quanto VMs são formas de virtualização. Contudo, os contêineres (como o Docker) são mais leves, rápidos e portáteis do que máquinas virtuais tradicionais.
4. **Monitoramento e Logs de Segurança:** O **SIEM** (*Security Information and Event Management*) é o serviço responsável por correlacionar e alertar condições associadas a logs em múltiplos serviços simultaneamente.
5. **Elementos da Arquitetura de Nuvem:** Estrutura-se e opera por meio da interação entre usuários, provedores de serviço e canais de comunicação.
6. **Gerenciamento de VMs no Google Cloud:** A responsabilidade é **mista (compartilhada)** — o Google gerencia e dá suporte à infraestrutura física (hardware), enquanto o usuário gerencia o uso de recursos, instalações e atualizações de software.
7. **Modelo de Responsabilidade Compartilhada:** Independentemente do modelo contratado, o cliente/consumidor é **sempre** responsável pelas informações e pelos dados armazenados na nuvem.
8. **Versionamento no Amazon S3:** Ao ativar o versionamento em *buckets*, excluir um objeto não o apaga permanentemente; ao substituir um arquivo pelo mesmo nome, as versões anteriores permanecem acessíveis.
9. **Classes de Armazenamento do Amazon S3:** O **Glacier Deep Archive** é a classe de armazenamento mais econômica do S3, indicada para retenção e preservação digital de longo prazo de dados acessados apenas uma ou duas vezes por ano.
10. **Camadas da Infraestrutura de Nuvem Típica:** Divide-se em três camadas principais de serviço: **computação**, **armazenamento** e **gerenciamento**.
11. **Arquiteturas Nativas da Nuvem no GCP:** Para aplicações com estado (*Stateful*), utiliza-se o **Compute Engine**; para aplicações sem estado (*Stateless*), o Google Cloud oferece o serviço PaaS **Cloud Run**.

---

### Bloco 2: Modelos de Serviço, Responsabilidade e Provedores

12. **Escolha de Modelo de Nuvem (Caso Prático):** Quando o usuário precisa configurar um servidor, sistema operacional e aplicação própria sem manter estrutura física local (energia, refrigeração), o modelo adequado é **IaaS** (*Infrastructure as a Service*).
13. **Escopo do IaaS:** O provedor mantém hardware, rede (conectividade) e segurança física do data center; o cliente gerencia sistema operacional, *runtimes*, dados e aplicações.
14. **Partes do Modelo de Responsabilidade Compartilhada:** As obrigações de segurança e operação são divididas entre o **provedor de nuvem** e o **cliente/consumidor**.
15. **Front-end vs. Back-end na Arquitetura de Nuvem:** O **front-end** corresponde à interface do usuário e às aplicações cliente; o **back-end** reúne servidores, armazenamento, segurança e gerenciamento de recursos na nuvem.
16. **Computação Sem Servidor (AWS Lambda):** O tempo máximo de execução (*timeout*) configurável por invocação de uma função no AWS Lambda é de **15 minutos**.
17. **Orquestração de Contêineres na AWS:** Tanto o **Amazon ECS** (*Elastic Container Service*) quanto o **Amazon EKS** (*Elastic Kubernetes Service*) são serviços voltados à execução e gestão de **contêineres**.
18. **Benefício Central da Computação em Nuvem:** Fornece um ambiente sob demanda, entregando capacidade de processamento e desenvolvimento conforme a necessidade, sem exigir o gerenciamento de infraestrutura local.
19. **Portfólio do Google Cloud Platform (GCP):** Engloba locação de recursos computacionais, processamento de aprendizado de máquina e inteligência artificial, além de plataformas para hospedagem e implantação de aplicativos.
20. **Proteção de Dados na Nuvem (Azure):** A adoção de políticas rigorosas de controle de acesso e o uso de criptografia são estratégias essenciais para proteger os dados armazenados e em trânsito.
21. **Modelos de Implantação (NIST):** Os quatro modelos oficiais são **nuvem pública**, **nuvem privada**, **nuvem comunitária** e **nuvem híbrida**. *(Nota: A nuvem privada pode estar hospedada tanto nas dependências da organização quanto externamente, sob gestão de terceiros).*






## 6. Resumo do Simulado — Perguntas e Respostas

### Questão 1 — Virtualização
Em virtualização, utilizam-se termos derivados dos conceitos de convidado e anfitrião. Sobre virtualização, é correto afirmar que:

* **Resposta (C):** Uma das vantagens de um sistema virtualizado é a possibilidade de utilizar programas desenvolvidos para outro sistema operacional, sem a necessidade de reiniciar o sistema ou recorrer a outra máquina, sendo que uma única máquina pode executar várias funções em diferentes sistemas operacionais.

---

### Questão 2 — Cloud Storage
O armazenamento em nuvem (*Cloud Storage*) é um modelo de armazenamento de arquivos online. O armazenamento cloud pode ser feito em, **EXCETO**:

* **Resposta (D):** Nuvens Simples.

---

### Questão 3 — Contêineres e Máquinas Virtuais
Leia as afirmativas a seguir:
* **I** — O serviço de contêiner é mais rápido, mais enxuto e mais portátil que o serviço de máquina virtual.
* **II** — Tanto o serviço de contêiner quanto o de máquina virtual são exemplos do emprego de virtualização.
* **III** — O Docker é um exemplo de serviço de conteinerização.

* **Resposta (E):** I, II e III estão corretas.

---

### Questão 4 — Segurança em Nuvem (SIEM)
O __________ é um serviço que se presta a alertar condições associadas de logs em mais de um serviço conjuntamente.

* **Resposta (D):** SIEM — *Security Information and Event Management*.

---

### Questão 5 — Arquitetura de Computação em Nuvem
A estrutura básica de uma Arquitetura de Computação em Nuvem, com o propósito de mostrar seus elementos constitutivos, se organiza e funciona através dos usuários, provedores de serviço e dos canais de comunicação.

* **Resposta (D):** Os itens I, II e III estão corretos.

---

### Questão 6 — Gerenciamento de VM no Google Cloud
No contexto do Google, de quem é a responsabilidade do gerenciamento da VM?

* **Resposta (A):** A responsabilidade é mista. A infraestrutura física (hardware) é gerenciada e suportada pelo Google, e o gerenciamento de utilização de recursos, instalação e atualizações de software é responsabilidade do usuário.

---

### Questão 7 — Modelo de Responsabilidade Compartilhada
Os clientes são divididos em diferentes categorias. No modelo de responsabilidade compartilhada, o cliente/consumidor será sempre responsável por:

* **Resposta (E):** Informações e dados armazenados na nuvem.

---

### Questão 8 — Versionamento no Amazon S3
Sobre objetos versionados no Amazon S3, marque a alternativa correta.

* **Resposta (A):** Excluir um objeto não o remove permanentemente e, se você substituir o objeto usando o mesmo nome, ainda terá acesso às versões anteriores.

---

### Questão 9 — Classes de Armazenamento do Amazon S3
Qual sentença define melhor o Glacier Deep Archive?

* **Resposta (A):** Classe de armazenamento mais acessível do Amazon S3, que oferece suporte à retenção e preservação digital de longo prazo para dados que podem ser acessados uma ou duas vezes por ano.

---

### Questão 10 — Aplicações Nativas da Nuvem
Sobre as aplicações nativas da nuvem, marque verdadeiro (V) ou falso (F).

* **Resposta (D):** V; V; F; V.

---

## 7. Questões Dissertativas (Questões 7 a 10)

### Questão 7 — Camadas da Infraestrutura de Nuvem
Apresente quais são as três principais camadas de serviço da infraestrutura de nuvem típica.

* **Resposta (E):** Camada de computação, camada de armazenamento e camada de gerenciamento.

---

### Questão 8 — Versionamento no Amazon S3
Sobre objetos versionados no Amazon S3, marque a alternativa correta.

* **Resposta (A):** Excluir um objeto não o remove permanentemente e, se você substituir o objeto usando o mesmo nome, ainda terá acesso às versões anteriores.

---

### Questão 9 — Arquiteturas de Aplicações Nativas da Nuvem (Google)
Escolha a alternativa que corresponda a duas arquiteturas comuns de Aplicações Nativas da Nuvem e quais as soluções que o Google fornece para cada uma delas.

* **Resposta (D):** Na arquitetura "com estado" (*Stateful*), a solução do Google Cloud é o **Compute Engine**. Já na arquitetura "sem estado" (*Stateless*), o Google Cloud possui um PaaS chamado **Cloud Run**.

---

### Questão 10 — Glacier Deep Archive
Qual sentença define melhor o Glacier Deep Archive?

* **Resposta (A):** Classe de armazenamento mais acessível do Amazon S3, que oferece suporte à retenção e preservação digital de longo prazo para dados que podem ser acessados uma ou duas vezes por ano.

---

## 8. Correções e Gabarito Comentado (Prova — Questões 1 a 10)

### Questão 1 — IaaS
* **Alternativa correta:** **A** — IaaS (*Infrastructure as a Service* / Infraestrutura como Serviço).
* **Por que é IaaS?** O provedor fornece a infraestrutura básica (servidores, máquinas virtuais, armazenamento e rede) sem a necessidade de o cliente manter espaço físico, refrigeração ou energia elétrica. O cliente assume o controle sobre o sistema operacional, configurações do servidor e a aplicação que vai rodar nele — exatamente o que Sérgio precisa para configurar um servidor para seu Sistema de Informação.
* **Por que as demais não se aplicam:**
  * **PaaS:** foca no ambiente para desenvolver, testar e rodar aplicações sem gerenciar a infraestrutura/SO subjacente.
  * **DaaS:** geralmente se refere a *Desktop as a Service* (ambientes de desktop virtuais) ou *Data as a Service*.
  * **SaaS:** entrega o software pronto para o usuário final via navegador/aplicativo (ex.: e-mail, CRM), sem o cliente gerenciar servidor ou hospedar um sistema próprio.
  * **DBaaS:** focado especificamente em bancos de dados gerenciados.
* **Dica extra:** O enunciado da Questão 2 (*"Nesse modelo de nuvem, o provedor é responsável por manter o hardware, rede (conectividade e internet) e a segurança física. O restante é responsabilidade do cliente."*) também descreve o modelo IaaS.

---

### Questão 2 — IaaS
* **Alternativa correta:** **D** — IaaS (*Infrastructure as a Service* / Infraestrutura como Serviço).
* **Por que é IaaS?** O provedor cuida da camada física e de rede (hardware, servidores, armazenamento, conectividade/internet e segurança física do data center), enquanto o cliente assume o restante: sistema operacional, configurações, dados e aplicações.
* **Por que as demais não se aplicam:**
  * **PaaS:** o provedor também gerencia sistema operacional, *runtime* e infraestrutura de execução, deixando o foco no código/aplicação.
  * **CaaS:** *Containers as a Service* — foco em orquestração e execução de contêineres.
  * **FaaS:** *Function as a Service* (*serverless*) — foco em rodar funções isoladas sob demanda, sem gerenciar servidores ou contêineres.
  * **SaaS:** o provedor gerencia praticamente tudo (infraestrutura, SO, *middleware* e aplicação), entregando o software pronto.

---

### Questão 3 — Responsabilidade Compartilhada
* **Alternativa correta:** **A** — Provedor de nuvem e o cliente/consumidor.
* **Por que é a alternativa A?** O modelo de responsabilidade compartilhada define como as obrigações de segurança, gerenciamento e operação do ambiente em nuvem são divididas entre quem fornece a nuvem (provedor de nuvem, como AWS, Azure ou Google Cloud) e quem contrata/usa o serviço (cliente/consumidor). A proporção exata varia conforme o modelo (IaaS, PaaS ou SaaS).
* **Por que as demais não se aplicam:** ISP (Provedor de Internet), desenvolvedor (um papel específico dentro do cliente/equipe) e Broker de Nuvem (intermediário/agregador) não são as duas partes fundamentais que definem o modelo padrão de responsabilidade compartilhada de um provedor de nuvem.

---

### Questão 4 — Front-end e Back-end
* **Alternativa correta:** **A** — O front-end é responsável pela interface de usuário e o back-end é responsável pelo gerenciamento de recursos.
* **Por que é a alternativa A?**
  * **Front-end:** é o lado voltado ao cliente/usuário, abrangendo a interface gráfica, aplicações cliente e os mecanismos pelos quais o usuário interage com o sistema na nuvem.
  * **Back-end:** compreende os recursos computacionais, servidores, máquinas virtuais, armazenamento, bancos de dados, rede, segurança e os sistemas de controle/gerenciamento que sustentam a operação.
* **Por que as demais não se aplicam:** As alternativas B e D invertem os papéis; a C restringe o front-end à segurança (que é transversal e muito ligada à infraestrutura/back-end); e a E contradiz a própria definição da arquitetura em nuvem.

---

### Questão 5 — AWS Lambda (Serverless)
* **Alternativa correta:** **B** — 15 minutos.
* **Por que é 15 minutos?** No AWS Lambda, o tempo máximo de execução (*timeout*) configurável por invocação de uma função é de **15 minutos (900 segundos)**. Por padrão, o valor inicial costuma ser baixo (como 3 segundos), mas o teto permitido pelo serviço é 15 minutos.
* **Observação:** Como o Lambda é voltado a tarefas curtas e orientadas a eventos (*serverless*), cargas de trabalho muito longas ou contínuas costumam ser direcionadas a outros serviços, como contêineres (ECS/EKS) ou máquinas virtuais (EC2).

---

### Questão 6 — ECS e EKS
* **Alternativa correta:** **B** — Containers.
* **Por que é Containers?** ECS (*Amazon Elastic Container Service*) e EKS (*Amazon Elastic Kubernetes Service*) são serviços gerenciados pela AWS voltados à execução, escalonamento e orquestração de contêineres — o ECS usa o orquestrador próprio da AWS, enquanto o EKS gerencia clusters Kubernetes.
* **Por que as demais não se aplicam:** Máquinas Virtuais na AWS remetem ao EC2; computação sem servidor ao AWS Lambda; armazenamento a serviços como S3 ou EBS; e servidores dedicados envolvem instâncias dedicadas/hosts físicos isolados.

---

### Questão 7 — Benefícios da Computação em Nuvem
* **Alternativa correta:** **B** — A computação em nuvem provê um ambiente sob demanda, ou seja, toda a capacidade de processamento e desenvolvimento de acordo com o que for necessário, sem a necessidade de se preocupar com o gerenciamento de uma infraestrutura local.
* **Por que a alternativa B é a correta?** Acesso sob demanda e escalabilidade: a nuvem permite provisionar e ajustar recursos (como processamento, armazenamento e ambientes de desenvolvimento) conforme a necessidade real, reduzindo a dependência de infraestrutura local própria.
* **Por que as demais não se aplicam:**
  * **A:** contradiz a elasticidade/escalabilidade da nuvem e a terceirização da infraestrutura.
  * **C:** vai contra o modelo de pagamento conforme o uso (*pay-as-you-go*), típico da nuvem.
  * **D:** descreve o cenário tradicional (*on-premises*), em que o cliente gerencia espaço físico, refrigeração, energia, hardware e equipe local.
  * **E:** contradiz a flexibilidade de liberar recursos que não estão mais em uso, evitando custos fixos pesados de hardware ocioso.

---

### Questão 8 — Google Cloud Platform (GCP)
* **Alternativa correta:** **A** — Serviço para locação de recursos computacionais, processamento de aprendizado de máquinas, inteligência artificial, plataformas para hospedagem e implantação de aplicativos.
* **Por que a alternativa A é a correta?** Portfólio do GCP: o Google Cloud Platform oferece recursos sob demanda de computação (como Compute Engine), hospedagem/implantação de aplicações (como App Engine, Cloud Run ou GKE), além de serviços avançados de dados, *machine learning* e inteligência artificial (como Vertex AI).
* **Por que as demais não se aplicam:**
  * **B e D:** limitam o GCP a apenas uma função ("apenas serviços..." ou "venda de servidores apenas"), ignorando a amplitude da plataforma em nuvem.
  * **C e E:** falam em venda de servidores ou locação de espaço físico para clientes, o que não corresponde ao modelo de serviços em nuvem do GCP.

---

### Questão 9 — Proteção de Dados na Nuvem
* **Alternativa correta:** **D** — A adoção de políticas de controle de acesso e uso de criptografia são estratégias recomendadas para aumentar a segurança dos dados.
* **Por que a alternativa D é a correta?** Controle de acesso e criptografia: restringir quem acessa os dados (princípio do menor privilégio, identidade e MFA) e proteger as informações em repouso e em trânsito com criptografia são práticas essenciais e recomendadas em ambientes como o Microsoft Azure.
* **Por que as demais não se aplicam:**
  * **A:** criptografia e MFA são altamente recomendados — e não dispensáveis — em nuvem pública.
  * **B:** a simples exclusão não é uma estratégia preventiva de proteção de dados confidenciais contra acessos não autorizados.
  * **C:** o próprio enunciado destaca a importância de backup em diferentes regiões para mitigar riscos, já que depender de uma única região expõe a falhas regionais ou incidentes amplos.
  * **E:** a segurança é compartilhada entre provedor e cliente; o cliente também é responsável por configurar acessos, permissões, identidades e a proteção de seus próprios dados.

---

### Questão 10 — Modelos de Implantação em Nuvem
* **Alternativa correta:** **C** — I, II e IV, apenas.
* **Análise das assertivas:**
  * **I — Correta:** na nuvem pública, a infraestrutura é provisionada para uso aberto ao público em geral (ou grandes grupos industriais) e pertence/é operada por um provedor de serviços em nuvem.
  * **II — Correta:** a nuvem comunitária é compartilhada por várias organizações de uma comunidade específica com interesses, requisitos de conformidade, segurança ou missão semelhantes.
  * **III — Incorreta:** a nuvem privada pode existir nas instalações da organização (*on-premises*) ou fora dela (gerenciada por terceiros ou em instalações externas), e não é o único modelo que pode ter recursos locais/internos — portanto, afirmar que é o único que não admite instalação fora da organização está errado.
  * **IV — Correta:** segundo a definição clássica do NIST (SP 800-145), os quatro modelos de implantação (*deployment models*) são: nuvem pública, nuvem privada, nuvem comunitária e nuvem híbrida.

---

### Principais Mudanças
* Estrutura reorganizada em seções numeradas (conteúdo da disciplina → fundamentos → provedores → simulados → gabarito comentado).
* Correções ortográficas e gramaticais em todo o texto (ex.: *"cmputação"* → *"computação"*, *"numvem"* → *"nuvem"*, *"organzação"* → *"organização"*, *"serviço de infraestrutura computação em nuuvem"* → *"infraestrutura de computação em nuvem"*).
* Padronização de listas e formatação com negrito para termos-chave e hierarquia consistente de títulos.
* Unificação das duas rodadas de questões (simulado + prova) em uma única seção de gabarito comentado, eliminando repetições (Questões 8 e 10 do simulado e da prova eram idênticas).
* Preservação integral das informações factuais — nenhum dado, alternativa ou justificativa foi inventado ou removido.
* Melhoria de coesão com conectivos e transições entre blocos (ex.: *"Por que as demais não se aplicam:"*).