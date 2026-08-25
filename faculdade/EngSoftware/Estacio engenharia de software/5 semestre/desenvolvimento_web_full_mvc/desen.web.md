# Desenvolvimento Web Full MVC

## Tema 1: Introdução à disciplina

- Apresentação da disciplina
- Conceitos e objetivos do curso
- Status: Concluído

## Tema 2: Implementação da Arquitetura MVC

### Descrição
Este conteúdo apresenta a arquitetura MVC aplicada ao desenvolvimento web, com foco em serviços que podem ser consumidos por aplicações web e mobile.

### Importância
A arquitetura MVC separa a aplicação em três camadas:

- Modelo (Model)
- Visão (View)
- Controle (Controller)

Essa separação facilita manutenção, testes e evolução independente de cada parte.

### Preparação
Para executar os exemplos, instale:

- JDK versão 10 ou superior
- Maven 3.8.4
- Eclipse
- Postman
- Talend API Tester (plugin de navegador)

### Prática colaborativa
No desenvolvimento, é comum pesquisar erros em fóruns como StackOverflow, GitHub e Reddit. Essa prática é essencial para aprender e resolver problemas com eficiência.

### Objetivos de aprendizado
- Reconhecer o gerenciador de dependências Maven
- Criar um projeto Spring Boot
- Organizar pacotes conforme o modelo MVC

### Contexto
Aplicações web atendem demandas em economia, educação, entretenimento, ciência e política. Em sistemas distribuídos, cada parte pode evoluir de forma independente e se comunicar por protocolos padrão.

Frameworks como Spring Boot e ferramentas como Maven ajudam a padronizar o desenvolvimento e acelerar a entrega de aplicações.

## Tema 3: Camada de Modelo

- Mapeamento Objeto-Relacional (ORM)
- JPA e JPQL
- Spring Data JPA
- Banco de dados H2 em memória
- Status: Concluído

## Tema 4: Camada de Controle

- Serviços REST
- Lógica de negócios
- Fluxo de requisições
- Status: Concluído

## Tema 5: Camada de Visão

- Apresentação de dados
- Integração front-end/back-end
- Status: Concluído

## Palavras-chave e tópicos importantes

- OOP: Programação Orientada a Objetos, paradigma que organiza código em classes e objetos para modelar o mundo real.
- Estruturas de dados: Formas de organizar dados na memória, como listas, filas, pilhas e mapas, para melhorar desempenho.
- Maven: Ferramenta de gerenciamento de dependências e build para projetos Java.
- Artefato Maven: Um pacote gerado pelo Maven, como um JAR ou WAR, identificado por groupId, artifactId e version.
- JPQL: Java Persistence Query Language, linguagem de consulta orientada a objetos usada com JPA.
- JPA API: Java Persistence API, especificação para mapeamento objeto-relacional e persistência de dados em Java.
- Spring Data JPA: Projeto Spring que simplifica o uso de JPA com repositórios e consultas automáticas.
- H2: Banco de dados relacional leve usado em memória para testes e desenvolvimento.
- XML: Linguagem de marcação usada para configuração e troca de dados estruturados.
- MVC: Arquitetura Model-View-Controller, padrão que separa dados, interface e lógica de controle.
- OAuth 2.0: Protocolo de autorização que permite acesso seguro a APIs em nome de um usuário.
- Security Filter Chain: Sequência de filtros do Spring Security que processa autenticação e autorização nas requisições.
- Spring Security: Framework Spring para proteger aplicações web com autenticação e autorização.
- MD5: Algoritmo de hash usado para gerar resumos de dados; hoje considerado inseguro para proteção de senhas.
- Retrofit: Biblioteca Java/Kotlin para consumir APIs REST de forma simples e tipada.
- Base64: Técnica para codificar dados binários em texto, útil para transferência de arquivos em formatos textuais.
- HTTP Security: Conjunto de práticas e configurações para proteger comunicações HTTP entre cliente e servidor.
- Viewport: Área visível de uma página web no navegador, importante para layouts responsivos.
- Thread: Unidade de execução dentro de um programa que permite operações simultâneas ou paralelas.
- WebJars: Forma de distribuir bibliotecas JavaScript e CSS como dependências Maven/Gradle.
- Alert / Alert Success: Mensagens de interface usadas para notificar usuários sobre ações e resultados.
- Sistema de grid: Estrutura de layout que organiza elementos em linhas e colunas, comum em CSS e design responsivo.

## Resumo de revisão

1. Maven Clean: Remove a pasta `target` para limpar artefatos de builds antigos. Resposta: D.
2. JSON: A estrutura com chaves `{}` e pares de chave/valor é JSON. Resposta: A.
3. Testes Unitários: JUnit é a ferramenta padrão para testes em Java. Resposta: C.
4. Eclipse + Maven: Crie um projeto usando a opção `Maven Project`. Resposta: E.
5. Spring Initializr: A dependência `spring-boot-starter-web` habilita aplicações web e REST. Resposta: B.
6. Dependência H2: No `pom.xml`, `artifactId` é `h2`. Resposta: C.
7. Persistência H2: H2 pode armazenar dados em memória RAM durante a execução. Resposta: A.
8. JPQL: No `createQuery`, use `Classe.class` para tipar o resultado. Resposta: C.
9. HQL: `FROM teste t WHERE t.m = 5` retorna objetos da classe `teste` que satisfazem a condição. Resposta: E.
10. SQL no H2: `CREATE TABLE` cria uma tabela no banco de dados. Resposta: E.
