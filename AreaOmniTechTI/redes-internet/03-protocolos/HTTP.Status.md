# Códigos de Status HTTP

Os códigos de status HTTP indicam o resultado de uma requisição entre cliente e servidor. Eles são organizados em cinco classes definidas pela IANA e pelas especificações HTTP/RFC.

- **1xx**: Informativo
- **2xx**: Sucesso
- **3xx**: Redirecionamento
- **4xx**: Erro do cliente
- **5xx**: Erro do servidor

## Sumário

- [1xx: Respostas Informativas](#1xx-respostas-informativas)
- [2xx: Respostas de Sucesso](#2xx-respostas-de-sucesso)
- [3xx: Redirecionamentos](#3xx-redirecionamentos)
- [4xx: Erros do Cliente](#4xx-erros-do-cliente)
- [5xx: Erros do Servidor](#5xx-erros-do-servidor)

---

## 1xx: Respostas Informativas

A classe 1xx é usada quando a requisição foi recebida e o servidor continua o processamento. Esses códigos são raros em aplicações web comuns.

| Código | Status | Descrição |
|-------:|:-------|:----------|
| 100 | Continue | O servidor recebeu os cabeçalhos da requisição; o cliente deve continuar enviando o corpo. |
| 101 | Switching Protocols | O servidor aceita trocar de protocolo conforme solicitado pelo cliente (por exemplo, WebSocket). |
| 102 | Processing | O servidor recebeu a requisição e está processando, mas ainda não há resposta final (WebDAV). |
| 103 | Early Hints | O servidor envia cabeçalhos preliminares para permitir pré-carregamento de recursos. |

---

## 2xx: Respostas de Sucesso

A classe 2xx indica que a requisição foi aceita, compreendida e processada com sucesso.

| Código | Status | Descrição |
|-------:|:-------|:----------|
| 200 | OK | Requisição bem-sucedida. O significado depende do método HTTP. |
| 201 | Created | Recurso criado com sucesso no servidor. |
| 202 | Accepted | Requisição aceita para processamento assíncrono, mas não concluída. |
| 203 | Non-Authoritative Information | Metadados retornados diferentes dos do servidor de origem. |
| 204 | No Content | Requisição processada com sucesso, sem corpo de resposta. |
| 205 | Reset Content | Solicita que o cliente redefina o formulário ou limpeza de estado. |
| 206 | Partial Content | Conteúdo parcial entregue, normalmente usado em downloads fragmentados. |
| 207 | Multi-Status | Retorna múltiplos códigos para diferentes recursos (WebDAV). |
| 208 | Already Reported | Os membros já foram relatados anteriormente na resposta. |
| 226 | IM Used | Concluído com base na transformação especificada pelo cabeçalho Delta-Encoding. |

---

## 3xx: Redirecionamentos

Os códigos 3xx indicam que é necessário tratar redirecionamento ou ação adicional para completar a requisição.

| Código | Status | Descrição |
|-------:|:-------|:----------|
| 300 | Multiple Choices | Escolha entre múltiplas representações do recurso. |
| 301 | Moved Permanently | Recurso movido permanentemente para outra URL. |
| 302 | Found | Recurso temporariamente movido para outra URL. |
| 303 | See Other | Use GET em outra URL para obter a resposta. |
| 304 | Not Modified | Recurso não foi modificado desde a última versão em cache. |
| 305 | Use Proxy | Acessar recurso por meio de proxy especificado. |
| 306 | (Unused) | Código reservado, não usado atualmente. |
| 307 | Temporary Redirect | Redirecionamento temporário preservando o método HTTP original. |
| 308 | Permanent Redirect | Redirecionamento permanente preservando o método HTTP original. |

**Nota:** `301` e `308` são permanentes; `302` e `307` são temporários. `303` instrui o cliente a usar `GET` em uma nova URL.

---

## 4xx: Erros do Cliente

A classe 4xx indica que há um problema na requisição do cliente.

| Código | Status | Descrição |
|-------:|:-------|:----------|
| 400 | Bad Request | Requisição inválida ou malformada. |
| 401 | Unauthorized | Autenticação é necessária ou falhou. |
| 402 | Payment Required | Reservado para pagamentos, raramente usado. |
| 403 | Forbidden | Requisição válida, mas acesso proibido. |
| 404 | Not Found | Recurso não encontrado no servidor. |
| 405 | Method Not Allowed | Método HTTP não permitido para o recurso. |
| 406 | Not Acceptable | Não há representação aceitável segundo o cabeçalho `Accept`. |
| 407 | Proxy Authentication Required | Autenticação do proxy é necessária. |
| 408 | Request Timeout | Tempo de espera da requisição expirou. |
| 409 | Conflict | Conflito com o estado atual do recurso. |
| 410 | Gone | Recurso foi removido permanentemente. |
| 411 | Length Required | Cabeçalho `Content-Length` obrigatório está ausente. |
| 412 | Precondition Failed | Uma pré-condição definida falhou. |
| 413 | Payload Too Large | Corpo da requisição é maior do que o servidor aceita. |
| 414 | URI Too Long | URI da requisição muito longa. |
| 415 | Unsupported Media Type | Tipo de mídia não suportado pelo servidor. |
| 416 | Range Not Satisfiable | Faixa solicitada não pode ser satisfeita. |
| 417 | Expectation Failed | Valor do cabeçalho `Expect` não pode ser satisfeito. |
| 418 | I'm a Teapot | Código de brincadeira do April Fools' RFC 2324. |
| 422 | Unprocessable Entity | Entidade semântica inviável; sintaxe correta mas inválida. |
| 423 | Locked | Recurso bloqueado (WebDAV). |
| 424 | Failed Dependency | Falha em uma dependência anterior. |
| 425 | Too Early | Requisição enviada cedo demais e potencialmente duplicada. |
| 426 | Upgrade Required | É necessário atualizar o protocolo. |
| 428 | Precondition Required | Pré-condição obrigatória não fornecida. |
| 429 | Too Many Requests | Limite de requisições excedido. |
| 431 | Request Header Fields Too Large | Cabeçalhos de requisição muito grandes. |
| 451 | Unavailable For Legal Reasons | Conteúdo indisponível por motivos legais. |

---

## 5xx: Erros do Servidor

A classe 5xx indica que o servidor falhou ao processar uma requisição válida.

| Código | Status | Descrição |
|-------:|:-------|:----------|
| 500 | Internal Server Error | Erro genérico no servidor. |
| 501 | Not Implemented | Funcionalidade não suportada. |
| 502 | Bad Gateway | Gateway ou proxy recebeu resposta inválida. |
| 503 | Service Unavailable | Serviço indisponível temporariamente. |
| 504 | Gateway Timeout | Tempo de espera esgotado no gateway ou proxy. |
| 505 | HTTP Version Not Supported | Versão HTTP não suportada pelo servidor. |
| 506 | Variant Also Negotiates | Negociação de conteúdo circular. |
| 507 | Insufficient Storage | Espaço de armazenamento insuficiente (WebDAV). |
| 508 | Loop Detected | Loop detectado na manipulação do recurso (WebDAV). |
| 510 | Not Extended | Requisição requer extensão adicional. |
| 511 | Network Authentication Required | Autenticação de rede requerida para acessar a rede. |

---

## Como usar esta tabela

- Use os códigos 2xx para indicar sucesso.
- Use 3xx para redirecionar clientes e proxies.
- Use 4xx para erros de requisição do cliente e validações.
- Use 5xx quando o servidor tiver falha interna.

### Dicas rápidas

- `204 No Content` não deve retornar corpo.
- `304 Not Modified` é usado com cache e headers condicionais (`ETag`, `If-Modified-Since`).
- `401 Unauthorized` significa que falta autenticação; `403 Forbidden` significa que a autenticação existe, mas o acesso é negado.
- `429 Too Many Requests` deve incluir cabeçalhos de limite de taxa sempre que possível.

---

## Referências

- RFC 7231, RFC 7232, RFC 7233, RFC 7235
- RFC 4918 (WebDAV)
- IANA HTTP Status Code Registry






##
http_status_codes:
  informational:
    100: "Continue - O servidor recebeu os cabeçalhos e o cliente pode continuar enviando a requisição."
    101: "Switching Protocols - O servidor está mudando o protocolo conforme solicitado."

  success:
    200: "OK - Resposta bem-sucedida."
    201: "Created - Um novo recurso foi criado com sucesso."
    204: "No Content - Requisição bem-sucedida, mas sem conteúdo na resposta."

  redirection:
    301: "Moved Permanently - URL foi movida permanentemente para outro endereço."
    302: "Found - Redirecionamento temporário."
    304: "Not Modified - Indica que o recurso não foi alterado."

  client_error:
    400: "Bad Request - Requisição inválida ou malformada."
    401: "Unauthorized - Necessário autenticação."
    403: "Forbidden - Acesso proibido, mesmo com autenticação válida."
    404: "Not Found - Recurso não encontrado."
    409: "Conflict - Conflito na requisição."

  server_error:
    500: "Internal Server Error - Erro genérico no servidor."
    502: "Bad Gateway - O servidor recebeu uma resposta inválida de outro servidor."
    503: "Service Unavailable - O servidor está temporariamente indisponível."
    504: "Gateway Timeout - O servidor demorou muito para responder."


################

 Usuário criado com sucesso	201 Created	Novo recurso criado
⚠️ Dados inválidos (ex: senha muito curta)	400 Bad Request	Entrada do cliente está incorreta
🔒 Token ausente ou inválido	401 Unauthorized	O usuário não está autenticado
⛔ Tentativa de acesso sem permissão	403 Forbidden	O usuário não tem autorização
🔍 Usuário não encontrado	404 Not Found	O recurso não existe
❌ Email já cadastrado	409 Conflict	Conflito na criação do recurso
🔥 Erro inesperado no servidor	500 Internal Server Error	Ocorreu um problema interno


################


create {
  try{
    return res.status(201).json({ 
      message: "Usuário criado com sucesso!", 
      user: newUser 
    });

  } catch (error) {
    return res.status(500).json({ message: "Erro interno do servidor." }); // 500 Internal Server Error
  }
});


usuário não encontrado
if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado!" }); // 404 Not Found
    }