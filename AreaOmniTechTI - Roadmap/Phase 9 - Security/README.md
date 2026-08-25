# Phase 9 - Security

## 1. Conceitos
CIA, risco, threat modeling, OWASP, autenticao, autorizacao, sessoes, OAuth2/OIDC, criptografia, TLS, secrets, logs, hardening e resposta a incidentes.

## 2-5. Perguntas
### Fundamental
## Pergunta
> O que e o principio do menor privilegio?
### Resposta curta
Cada identidade recebe apenas as permissoes necessarias pelo menor tempo possivel.

### Intermediaria
## Pergunta
> Hash e criptografia sao iguais?
### Resposta curta
Hash e uma transformacao unidirecional para verificacao; criptografia e reversivel com uma chave apropriada.

### Avancada
## Pergunta
> Como proteger uma API contra abuso?
### Resposta curta
Valido entradas, aplico autorizacao, rate limit, limites de recursos, logs, alertas e corrijo vulnerabilidades de dependencia.

### Entrevista
## Pergunta
> Como voce faz threat modeling?
### Resposta curta
Mapeio ativos e fluxos, identifico ameacas, priorizo risco e defino mitigacoes verificaveis.

## 6. Comportamental
Conte sobre um risco que voce comunicou e mitigou sem bloquear desnecessariamente o produto.

## 7-8. Pratica e exercicios
Faça threat model, corrija um laboratorio OWASP, configure headers, rotacione segredo e escreva um playbook de incidente.

## 9. Problemas de programacao
Validador seguro, rate limiter e deteccao de anomalias em logs.

## 10-12. Erros, pegadinhas e explicacao
Erro comum: confiar em validacao client-side. Pegadinha: JWT assinado nao e necessariamente criptografado. Em 30 segundos: seguranca reduz risco de confidencialidade, integridade e disponibilidade. Em 2 minutos: ameaca, controle e evidencia. Em entrevista: explique limites e defesa em profundidade.

## 13-16. Exemplos e projetos
Projeto: API segura com OAuth2/OIDC, RBAC, secrets manager, SAST/DAST, auditoria e resposta documentada.

## 17. Checklist
- [ ] Identifico riscos e abusos.
- [ ] Implemento authn/authz e protecao de dados.
- [ ] Registro e respondo incidentes.

## 18-20. Glossario e ingles
Glossario: ameaça, risco, ativo, nonce, segredo, permissao, auditoria. English: threat model, vulnerability, exploit, encryption, hashing, least privilege, incident response.
