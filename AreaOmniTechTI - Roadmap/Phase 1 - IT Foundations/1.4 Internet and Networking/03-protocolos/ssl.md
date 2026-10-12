# SSL/TLS: Do Básico ao Avançado

SSL (Secure Sockets Layer) foi o protocolo original de criptografia para conexão segura na internet. Hoje, o termo permanece comum, mas o padrão atual é o TLS (Transport Layer Security). O SSL é, na prática, um precursor do TLS e sua arquitetura conceitual ainda é útil para entender a evolução da segurança de rede.

## 📌 O que é SSL/TLS?

- **Confidencialidade**: os dados são criptografados para que terceiros não possam ler o conteúdo.
- **Integridade**: qualquer modificação no tráfego é detectada e rejeitada.
- **Autenticação**: o servidor se identifica com um certificado digital emitido por uma Autoridade Certificadora (CA).

## 🔐 Por que isso importa?

SSL/TLS protege informações sensíveis em trânsito, como:
- senhas
- tokens de autenticação
- dados bancários
- informações pessoais

Sem SSL/TLS, esses dados podem ser interceptados por qualquer atacante na mesma rede ou por roteadores mal-configurados.

## 🤝 Como funciona o handshake TLS

Antes de trocar dados HTTP, cliente e servidor realizam o handshake TLS:

1. **Client Hello**: o cliente envia versões suportadas, suítes de cifra e extensões.
2. **Server Hello**: o servidor escolhe a versão e a cifra, e envia seu certificado.
3. **Validação do certificado**: o cliente verifica se o certificado é válido, confiável e se corresponde ao domínio.
4. **Troca de chave**: cliente e servidor derivam uma chave de sessão secreta.
5. **Comunicação segura**: os dados são transmitidos criptografados usando a chave de sessão.

## 🧾 Certificados digitais

Um certificado digital contém:
- nome do domínio
- chave pública do servidor
- emissor (CA)
- período de validade
- assinatura digital da CA

O cliente confia no certificado porque a CA é reconhecida como confiável. Se o certificado estiver expirado, inválido ou não corresponder ao domínio, o navegador rejeita a conexão.

## 📈 Evolução de versões

- **SSLv2 / SSLv3**: obsoletos e inseguros.
- **TLS 1.0 / TLS 1.1**: depreciados.
- **TLS 1.2**: padrão seguro e amplamente suportado.
- **TLS 1.3**: versão mais rápida e mais segura, com handshake otimizado.

Hoje, o recomendado é habilitar apenas **TLS 1.2** e **TLS 1.3**.

## ⚙️ Componentes avançados

- **Cipher suites**: definem algoritmos de criptografia e autenticação.
- **Perfect Forward Secrecy (PFS)**: evita que uma chave privada comprometida revele sessões anteriores.
- **OCSP / OCSP Stapling**: verifica se um certificado foi revogado.
- **HSTS**: força HTTPS para domínios que já usaram conexão segura.

## 🔄 Mutual TLS (mTLS)

No mTLS, tanto o servidor quanto o cliente autenticam-se com certificados. Isso aumenta a segurança em APIs internas, sistemas corporativos e conexões máquina a máquina.

## ✅ Boas práticas de configuração

- Use **TLS 1.3** sempre que possível.
- Desative **SSLv2**, **SSLv3**, **TLS 1.0** e **TLS 1.1**.
- Prefira **ECDHE** para Perfect Forward Secrecy.
- Use cifras modernas como **AES-GCM** e **ChaCha20-Poly1305**.
- Ative **HSTS** e proteção contra downgrade.
- Mantenha certificados atualizados e com renovação automatizada.

## 💡 Resumo

SSL/TLS é a base da segurança moderna na internet. Mesmo que o nome SSL seja hoje mais histórico, o conceito permanece: estabelecer uma conexão segura, confidencial e autenticada entre cliente e servidor.

## 📚 Referências rápidas

- HTTPS = HTTP + SSL/TLS
- Porta padrão HTTPS: `443`
- SSL é legado; TLS é atual
- Use sempre certificados válidos e atuais
