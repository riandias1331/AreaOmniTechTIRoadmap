# Protocolos de Rede — Resumo Rápido

Pequeno guia dos protocolos essenciais: HTTP, HTTPS, DNS, FTP, SMTP — o que fazem, portas padrão e notas de segurança.

---

## HTTP
- O que é: Protocolo de aplicação para transferência de hipertexto (web).
- Porta padrão: 80 (TCP).
- Características: texto puro, sem criptografia; usa métodos como GET, POST, PUT, DELETE.
- Uso: sites, APIs sem TLS.
- Nota: evite para dados sensíveis — use HTTPS.

## HTTPS
- O que é: HTTP sobre TLS/SSL — versão segura.
- Porta padrão: 443 (TCP).
- Características: confidencialidade, integridade e autenticação (certificados).
- Uso: navegação segura, APIs protegidas.
- Boas práticas: HSTS, certificados válidos, TLS 1.2+.

## DNS
- O que é: Domain Name System — resolve nomes em endereços IP e retorna registros (A, AAAA, MX, TXT, CNAME, etc).
- Porta padrão: 53 (UDP para consultas; TCP para transferências e respostas truncadas).
- Características: hierárquico, fortemente cacheado.
- Segurança: DNSSEC, DoT/DoH para privacidade; proteger contra cache poisoning.

## FTP
- O que é: File Transfer Protocol — transferência de arquivos.
- Portas: 21 (controle), portas dinâmicas para dados (active/passive).
- Características: texto claro (credenciais em plaintext).
- Alternativas seguras: FTPS (FTP+TLS) ou SFTP (SSH File Transfer).
- Uso: migração de arquivos, servidores legados — preferir SFTP/FTPS.

## SMTP
- O que é: Simple Mail Transfer Protocol — envio de e-mails entre servidores.
- Portas: 25 (SMTP), 587 (submission, STARTTLS), 465 (smtps/implicit TLS).
- Características: encaminhamento de email; usa MX records no DNS.
- Segurança: usar STARTTLS/SMTPS, SPF/DKIM/DMARC para autenticidade e deliverability.

---

## Tabela Resumo

| Protocolo | Porta padrão | Função breve | Segurança recomendada |
|---:|:---:|---|---|
| HTTP  | 80  | Web não criptografada | Usar HTTPS |
| HTTPS | 443 | Web criptografada | TLS 1.2+/HSTS |
| DNS   | 53  | Resolução de nomes | DNSSEC, DoT/DoH |
| FTP   | 21  | Transferência de arquivos | Preferir SFTP/FTPS |
| SMTP  | 25/587/465 | Envio de e-mail | STARTTLS/SMTPS, SPF/DKIM/DMARC |

---

## Comandos úteis (diagnóstico)
- HTTP(S): curl -I https://example.com  
- DNS: dig @8.8.8.8 example.com A / dig +short example.com  
- FTP: lftp, ftp, sftp (preferir sftp)  
- SMTP: openssl s_client -starttls smtp -connect mail.example.com:587

---

## Boas práticas rápidas
- Sempre proteger tráfego sensível com TLS.  
- Assinar zonas DNS críticas com DNSSEC.  
- Monitorar serviços e limitar acesso por ACLs/firewalls.  
- Preferir protocolos modernos/seguro (HTTPS, SFTP) em vez de suas versões sem criptografia.

```// filepath: e:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\10-redes-internet\03-protocolos\protocolos-de-rede.md

# Protocolos de Rede — Resumo Rápido

Pequeno guia dos protocolos essenciais: HTTP, HTTPS, DNS, FTP, SMTP — o que fazem, portas padrão e notas de segurança.

---

## HTTP
- O que é: Protocolo de aplicação para transferência de hipertexto (web).
- Porta padrão: 80 (TCP).
- Características: texto puro, sem criptografia; usa métodos como GET, POST, PUT, DELETE.
- Uso: sites, APIs sem TLS.
- Nota: evite para dados sensíveis — use HTTPS.

## HTTPS
- O que é: HTTP sobre TLS/SSL — versão segura.
- Porta padrão: 443 (TCP).
- Características: confidencialidade, integridade e autenticação (certificados).
- Uso: navegação segura, APIs protegidas.
- Boas práticas: HSTS, certificados válidos, TLS 1.2+.

## DNS
- O que é: Domain Name System — resolve nomes em endereços IP e retorna registros (A, AAAA, MX, TXT, CNAME, etc).
- Porta padrão: 53 (UDP para consultas; TCP para transferências e respostas truncadas).
- Características: hierárquico, fortemente cacheado.
- Segurança: DNSSEC, DoT/DoH para privacidade; proteger contra cache poisoning.

## FTP
- O que é: File Transfer Protocol — transferência de arquivos.
- Portas: 21 (controle), portas dinâmicas para dados (active/passive).
- Características: texto claro (credenciais em plaintext).
- Alternativas seguras: FTPS (FTP+TLS) ou SFTP (SSH File Transfer).
- Uso: migração de arquivos, servidores legados — preferir SFTP/FTPS.

## SMTP
- O que é: Simple Mail Transfer Protocol — envio de e-mails entre servidores.
- Portas: 25 (SMTP), 587 (submission, STARTTLS), 465 (smtps/implicit TLS).
- Características: encaminhamento de email; usa MX records no DNS.
- Segurança: usar STARTTLS/SMTPS, SPF/DKIM/DMARC para autenticidade e deliverability.

---

## Tabela Resumo

| Protocolo | Porta padrão | Função breve | Segurança recomendada |
|---:|:---:|---|---|
| HTTP  | 80  | Web não criptografada | Usar HTTPS |
| HTTPS | 443 | Web criptografada | TLS 1.2+/HSTS |
| DNS   | 53  | Resolução de nomes | DNSSEC, DoT/DoH |
| FTP   | 21  | Transferência de arquivos | Preferir SFTP/FTPS |
| SMTP  | 25/587/465 | Envio de e-mail | STARTTLS/SMTPS, SPF/DKIM/DMARC |

---

## Comandos úteis (diagnóstico)
- HTTP(S): curl -I https://example.com  
- DNS: dig @8.8.8.8 example.com A / dig +short example.com  
- FTP: lftp, ftp, sftp (preferir sftp)  
- SMTP: openssl s_client -starttls smtp -connect mail.example.com:587

---

## Boas práticas rápidas
- Sempre proteger tráfego sensível com TLS.  
- Assinar zonas DNS críticas com DNSSEC.  
- Monitorar serviços e limitar acesso por ACLs/firewalls.  
- Preferir protocolos modernos/seguro (HTTPS, SFTP) em vez de suas versões sem criptografia.
