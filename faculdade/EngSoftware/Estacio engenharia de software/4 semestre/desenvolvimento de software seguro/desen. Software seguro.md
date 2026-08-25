# 🔐 Desenvolvimento Seguro de Software (Secure SDLC)

> **Objetivo**: Integrar segurança em todo o ciclo de vida do software (SDLC) desde a concepção até a manutenção em produção.

---

## 📚 Visão Geral

O Desenvolvimento Seguro de Software não é apenas um conjunto de ferramentas, mas uma **mudança cultural** que coloca segurança no centro de todas as decisões de desenvolvimento. Cobre:

- ✅ Princípios fundamentais de segurança (CIA Triad)
- ✅ Design seguro desde o início (Security by Design)
- ✅ Validação rigorosa de entradas
- ✅ Criptografia e gerenciamento de chaves
- ✅ Testes de segurança automatizados
- ✅ Modelagem de ameaças (STRIDE)
- ✅ DevSecOps e CI/CD seguro
- ✅ Conformidade com normas (OWASP, Microsoft SDL, ISO 27000)

---

## 📖 História e Contexto

### Evolução de 2010 até 2026

| Período | Evento | Impacto |
|---------|--------|--------|
| 2010-2015 | Breaches massivos (Sony, Target, OPM) | Segurança negligenciada |
| 2015-2020 | Surgimento de OWASP, Microsoft SDL, DevSecOps | Frameworks de segurança |
| 2020-2023 | Pandemia + ataques ransomware + LGPD/GDPR | Segurança obrigatória |
| 2024-2026 | IA em ataques, Zero Trust, Supply Chain attacks | Segurança integrada é padrão |

### Por que em 2026 DevSecOps é não-negociável?

- 🚨 **Regulações**: LGPD, GDPR, CCPA com multas bilionárias
- 🤖 **IA em Ataques**: Adversários usam deep learning
- 🔗 **Supply Chain Attacks**: Falha em dependência = falha da aplicação
- 📊 **Reputação**: Breach = Perda de clientes + confiança
- 💰 **Custos**: Segurança no fim custa 100x mais que no início

---



1. Princípios de Segurança e Software Seguro

CIA Triad (Confidencialidade, Integridade, Disponibilidade)







Princípio



Definição





Confidencialidade



Apenas pessoas autorizadas acessam dados.





Integridade



Dados não são modificados sem autorização.





Disponibilidade



Sistemas/dados acessíveis quando necessários.

Autenticação e Autorização





Autenticação: Identifica o usuário (ex.: login/senha, MFA).



Autorização: Define permissões (ex.: RBAC – Role-Based Access Control).

Criptografia







Tipo



Características





Simétrica



Mesma chave para criptografar/descriptografar (ex.: AES).





Assimétrica



Chave pública (criptografa) e privada (descriptografa) (ex.: RSA).





Função Hash



Transforma dados em valor fixo (ex.: SHA-256). Não reversível.

Controle de Acesso





Privilégio Mínimo: Usuário tem apenas permissões necessárias.



Separação de Funções: Evita conflitos de interesse.



2FA (Autenticação de 2 Fatores): Camada extra de segurança.



Monitoramento e Auditoria: Logs de acesso.

Assinaturas Digitais





Usa criptografia assimétrica para garantir autenticidade e integridade.



Ex.: Certificados SSL/TLS.



2. Design de Software Seguro (Security by Design)

Princípios Fundamentais







Princípio



Descrição





Privilégio Mínimo



Usuário/processo com menor permissão possível.





Defesa em Profundidade



Múltiplas camadas de segurança (ex.: firewall + WAF + validação).





Padrões à Prova de Falha



Sistema falha de forma segura (ex.: negar por padrão).





Separação de Funções



Divisão de responsabilidades.





Economia de Mecanismo



Menos código = menos vulnerabilidades.





Tratamento de Erros Seguro



Não expor stack traces ou dados sensíveis.

Práticas de Codificação Segura





Validação de entrada rigorosa.



Uso de bibliotecas confiáveis (ex.: OWASP ESAPI, Validator.js).



Controle de versão seguro (ex.: Git com branches protegidas).



3. Validação de Entrada (Input Validation)

Etapas no Servidor





Identificação de Entradas



Definição de Regras (formato, tamanho, tipo)



Validação



Limpeza (Sanitização)



Verificação de Vulnerabilidades (ex.: SQLi, XSS)



Log de Erros



Atualização de Regras

Bibliotecas Populares







Linguagem



Biblioteca





Java



OWASP ESAPI





JavaScript



Validator.js





Python



Django Forms





Geral



InputSanitizer

Testes de Validação





Entradas válidas/inválidas



Teste de estresse



Fuzzing



Revisão de código (SAST)



4. Processamento Seguro de Dados

Controle de Acesso





Criação de perfis



Privilégio mínimo



2FA



Monitoramento

Criptografia de Dados





Algoritmos: AES, RSA, SHA-256



Gerenciamento de Chaves: KMS (Key Management Service)

Protocolos Seguros







Protocolo



Uso





TLS/SSL



Comunicação HTTPS





SFTP



Transferência segura de arquivos





IPSec



VPNs





SMTPS



E-mails seguros





SSH



Acesso remoto



5. Chamadas de Função e APIs Seguras

Riscos





Função vulnerável → todos os chamadores expostos.



APIs de terceiros com falhas.

Mitigação





Validar entrada/saída da API



Usar bibliotecas oficiais e atualizadas



Testes de integração



6. Saída Segura de Dados

Práticas





Criptografia na saída (ex.: AES, Triple DES)



SSL/TLS em trânsito



Gerenciamento de chaves seguro



Evitar exposição de erros



Vulnerabilidade comum: Mau gerenciamento de chaves → brecha total.



7. Vulnerabilidades e Ameaças

Tipos de Ataques







Ataque



Descrição





SQL Injection



Injeção de SQL malicioso





XSS



Injeção de scripts no cliente





Buffer Overflow



Sobrecarga de memória





Shellcode



Código executado pós-exploit





Exploit + Payload



Exploit abre brecha; payload executa ação maliciosa

Modelagem de Ameaças





Identificar: Metas, ativos, ameaças, conformidade



Diagrama de Fluxo de Dados (DFD)



Tipos de Ameaças (STRIDE):





Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege



Mitigação



Validação: Testes, revisão, comunicação



8. Ciclo de Vida de Desenvolvimento Seguro (SDL)

Fases





Requisitos de Segurança



Design Seguro



Implementação Segura



Verificação (Testes)



Lançamento



Manutenção (Patches, Monitoramento)

Frameworks







Framework



Foco





OWASP



Guia de boas práticas





Microsoft SDL



Integração com DevOps





SAFECode



Treinamento e práticas





NIST



Padrões governamentais



9. DevSecOps

Definição

Integração de segurança no DevOps, com automação desde o início.

Benefícios





Redução de custos



Maior qualidade



Entrega mais rápida



Conformidade



Resiliência



Transparência



Agilidade

CI/CD + DevSecOps





Automação: Testes SAST, DAST, SCA



Ferramentas: SonarQube, OWASP ZAP, Trivy



Scripts de Teste: JUnit, PyTest, Jasmine



10. Testes de Software Seguro







Tipo



Ferramenta/Exemplo





Unidade



JUnit





Integração



Postman





Aceitação



Selenium





Desempenho



JMeter





Segurança



OWASP ZAP, Burp Suite





Conformidade



Checklists ISO



11. Normas e Conformidade







Norma



Descrição





ISO/IEC 27001



SGSI (Sistema de Gestão de Segurança da Informação)





ISO/IEC 27002



Controles de segurança





ISO/IEC 27005



Gestão de riscos





ISO/IEC 27017



Segurança em nuvem





ISO/IEC 15288



Ciclo de vida de sistemas



12. Exemplos Práticos

Validação de Login (JavaScript)

const validator = require('validator');
if (!validator.isEmail(email) || !validator.isLength(password, { min: 8 })) {
    throw new Error("Entrada inválida");
}

Criptografia Simétrica (Python)

from cryptography.fernet import Fernet
key = Fernet.generate_key()
cipher = Fernet(key)
token = cipher.encrypt(b"dados secretos")



13. Perguntas e Respostas (Quiz)





Como um login simples afeta a segurança?
→ A) Inserção de código malicioso sem tratamento.



Como evitar vulnerabilidades de terceiros?
→ B) Usar bibliotecas oficiais e atualizadas.



Melhor forma de processar dados com segurança?
→ E) Validar entrada + controle de acesso + privilégio mínimo.



Eficácia do privilégio mínimo?
→ E) Gerenciamento de perfis.



Risco em chamadas de função?
→ C) Função vulnerável expõe todos os chamadores.



Mitigar riscos em APIs?
→ A) Validar entrada e saída.



Evitar corrupção na saída?
→ E) Criptografar.



Vulnerabilidade por criptografia?
→ C) Mau gerenciamento de chaves.



14. Mini Exercícios Práticos





Crie uma função de validação de entrada com OWASP ESAPI (Java).



Implemente criptografia AES em Python para dados sensíveis.



Monte um diagrama STRIDE para um sistema de login.



Configure um pipeline CI/CD com SAST (ex.: SonarQube).



Escreva um teste de segurança com OWASP ZAP.



15. Mini Exercícios Teóricos





Explique a diferença entre autenticação e autorização.



Por que o privilégio mínimo é essencial?



Como o DevSecOps difere do modelo tradicional?



Qual a importância do tratamento de erros seguro?



Liste 3 controles da ISO 27001.



O que é fuzzing e por que é útil?



16. Respostas dos Exercícios Teóricos





Autenticação: Quem é você? / Autorização: O que você pode fazer?



Privilégio mínimo: Reduz superfície de ataque.



DevSecOps: Segurança integrada desde o início vs. adicionada no final.



Tratamento de erros: Evita vazamento de informações.



ISO 27001: Política de segurança, controle de acesso, criptografia.



Fuzzing: Injeta dados aleatórios para encontrar falhas.



17. Desafios Práticos

Desafio 1: Sistema Seguro de Login
→ Implemente login com 2FA, hash de senha (bcrypt), validação de entrada e logs.

Desafio 2: Pipeline DevSecOps
→ Monte CI/CD com testes SAST, DAST e SCA.



18. Recursos





OWASP Top 10: owasp.org



Microsoft SDL: microsoft.com/sdl



DevSecOps Guide: devsecops.org



ISO 27001: iso.org



19. Dicas para o Sucesso





Ambiente: VS Code + Docker + GitLab CI



Cronograma: 2h/dia para OWASP e testes



Prática Extra: Participe do OWASP Juice Shop



Contexto 2025: Prepare-se para LGPD, GDPR, Zero Trust, IA em ataques

Entrega: Gist com código, diagramas STRIDE, pipeline CI/CD. Responda com o link.