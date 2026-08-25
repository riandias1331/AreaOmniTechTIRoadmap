# Phase 4 - Back-End Development

## 1. Conceitos
HTTP APIs, REST, autenticacao, autorizacao, validacao, Node/Express, TypeScript, Spring Boot, .NET, Django, OOP, filas, cache, observabilidade e resiliencia.

## 2-5. Perguntas
### Fundamental
## Pergunta
> O que e uma API REST?
### Resposta curta
Uma interface orientada a recursos que usa HTTP, representacoes e semantica de metodos para comunicar clientes e servidor.

### Intermediaria
## Pergunta
> Autenticacao e autorizacao sao iguais?
### Resposta curta
Autenticacao identifica o usuario; autorizacao decide o que ele pode fazer.

### Avancada
## Pergunta
> Como tornar uma API resiliente?
### Resposta curta
Use timeouts, retries limitados, circuit breaker, idempotencia, filas e observabilidade conforme o tipo de falha.

### Entrevista
## Pergunta
> Como voce desenharia um endpoint de criacao?
### Resposta curta
Definiria contrato, validacao, autorizacao, transacao, idempotencia, status HTTP, erros e metricas.

## 6. Comportamental
Conte sobre uma API que voce manteve ou evoluiu sem quebrar consumidores.

## 7-8. Pratica e exercicios
Construa CRUD com validacao, paginacao, logs estruturados, OpenAPI, autenticacao e testes de integracao.

## 9. Problemas de programacao
Rate limiter, worker de fila, parser de logs e agregador concorrente.

## 10-12. Erros, pegadinhas e explicacao
Erro comum: confiar em dados vindos do cliente. Pegadinha: retry pode duplicar efeitos. Em 30 segundos: back-end aplica regras com contratos confiaveis. Em 2 minutos: percorra request, dominio, persistencia e resposta. Em entrevista: explicite falhas e compatibilidade.

## 13-16. Exemplos e projetos
Projeto: API de pedidos com dois frameworks, OpenAPI, banco, fila, Docker e testes.

## 17. Checklist
- [ ] Desenho endpoints e contratos.
- [ ] Implemento autenticacao, validacao e erros.
- [ ] Observo e testo servicos.

## 18-20. Glossario e ingles
Glossario: idempotencia, middleware, DTO, latencia, throughput. English: endpoint, payload, authentication, authorization, middleware, dependency injection.
