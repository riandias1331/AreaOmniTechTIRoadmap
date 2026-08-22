# HTTP e HTTPS — Resumo em Markdown

HTTP (HyperText Transfer Protocol) e HTTPS (HTTP Secure) governam a comunicação entre navegador (cliente) e servidor web. Abaixo, o essencial organizado em tópicos.

---

O que são HTTP e HTTPS (bem direto)

HTTP → comunicação sem criptografia (dados “abertos”). port 80

HTTPS → comunicação criptografada com SSL/TLS (segura). port 443

## 1. HTTP

- O que é: protocolo para transferência de hipertexto na web.  
- Característica principal: stateless — cada requisição é independente.  
- Camada: Aplicação (OSI/TCP‑IP).  
- Porta padrão: 80 (TCP).  
- Desvantagem: transmite dados em texto puro — credenciais e dados sensíveis podem ser interceptados.

Principais métodos: GET, POST, PUT, DELETE, etc.

---

## 2. HTTPS

- O que é: HTTP sobre SSL/TLS (HTTP + TLS).  
- Segurança:
  - Criptografia dos dados em trânsito (confidencialidade).
  - Autenticação do servidor via certificado emitido por CA.
  - Integridade dos dados (detecção de alterações).
- Camada: TLS opera entre Camada de Aplicação e Transporte.  
- Porta padrão: 443 (TCP).

---

## 3. Mecanismos do TLS/SSL

- Criptografia simétrica para sessão, assimétrica para handshake.  
- Certificados digitais (X.509) fornecem identificação do servidor.  
- Prevenção de MITM (man‑in‑the‑middle) quando certificados válidos são usados.

---

## 4. Comparativo rápido

| Recurso | HTTP | HTTPS |
|---|---:|---:|
| Criptografia | Não | Sim (TLS) |
| Integridade | Não garantida | Garantida |
| Porta padrão | 80 | 443 |
| Certificado | Não requerido | Requer certificado SSL/TLS |
| URL | http:// | https:// (cadeado no navegador) |

---

## 5. Por que HTTPS é padrão hoje

- Segurança: protege dados sensíveis e privacidade do usuário.  
- Exigências de navegadores e APIs modernas (Service Workers, geolocation etc.).  
- SEO: Google favorece sites HTTPS.  
- Confiança: navegadores alertam quando site é "Não seguro".

Boas práticas: usar TLS 1.2+ / 1.3, HSTS, certificados válidos e renovação automática.

---

## 6. Comandos/diagnóstico rápidos

- Testar certificado / handshake:
  ```bash
  openssl s_client -connect example.com:443
  ```
- Ver cabeçalho HTTP:
  ```bash
  curl -I http://example.com
  curl -I https://example.com
  ```

---

Arquivo salvo como: `ftp-smtp-pop3.md` — (conteúdo: HTTP e HTTPS).