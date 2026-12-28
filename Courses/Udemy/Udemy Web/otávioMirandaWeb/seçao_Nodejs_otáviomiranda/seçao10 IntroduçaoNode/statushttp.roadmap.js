


// //2xx - sucess
//     // 201

// //4xx - error client

// //5xx - error server

// Response:

// HTTP Status Codes:

// 2xx - Success:

// 200 OK: The request was successful.
// 201 Created: The resource was successfully created.
// 202 Accepted: The request has been accepted for processing, but the processing has not been completed yet.   
// 204 No Content: The server successfully processed the request, but there is no content to return.
// 206 Partial Content: The server is returning a partial response, due to a Range request by the client.
// 4xx - Client Error:

// 400 Bad Request: The server could not understand the request due to invalid syntax or missing parameters.
// 401 Unauthorized: The request requires user authentication.   
// 403 Forbidden: The server understood the request, but refuses to fulfill it.   
// 404 Not Found: The requested resource could not be found.
// 405 Method Not Allowed: The method specified in the request is not allowed for the requested resource.   
// 406 Not Acceptable: The server cannot produce a response that is acceptable to the client.
// 409 Conflict: The request could not be completed due to a conflict with the current state of the resource.
// 415 Unsupported Media Type: The server is unable to process the format of the request entity.
// 422 Unprocessable Entity: The server understands the content type of the request entity, but it is unable to process the content.
// 5xx - Server Error:

// 500 Internal Server Error: The server encountered an unexpected condition that prevented it from fulfilling the request.
// 501 Not Implemented: The server does not support the functionality required to fulfill the request.   
// 502 Bad Gateway: The server received an invalid response from an upstream server that it acted as a gateway for.   
// 503 Service Unavailable: The server is currently unavailable.
// 504 Gateway Timeout: The server did not receive a timely response from an upstream server that it acted as a gateway for.   
// 505 HTTP Version Not Supported: The server does not support the HTTP version used in the request.





// 1xx - Informativo
// 100 Continue: O cliente deve continuar com a requisição.
// 101 Switching Protocols: O servidor está trocando para um novo protocolo, conforme solicitado pelo cliente.
// 102 Processing: A requisição está sendo processada.
// 103 Early Hints: Permite que o servidor envie cabeçalhos preliminares ao cliente.

// 2xx - Sucesso
// Indica que a requisição foi bem-sucedida.
// 200 OK: A requisição foi bem-sucedida e o servidor retornou a resposta esperada.
// 201 Created: Um novo recurso foi criado com sucesso (por exemplo, um novo usuário ou um novo post).
// 202 Accepted: A requisição foi aceita para processamento, mas o processamento ainda não foi concluído.
// 204 No Content: A requisição foi bem-sucedida, mas o servidor não retornará nenhum conteúdo no corpo da resposta.
// 206 Partial Content: A requisição foi parcialmente atendida, geralmente em resposta a uma requisição de intervalo (Range).

// ... (já listados anteriormente)
// 3xx - Redirecionamento
// 301 Moved Permanently: O recurso solicitado foi movido permanentemente para um novo URI.
// 302 Found: O recurso solicitado foi temporariamente movido para um novo URI.
// 303 See Other: A resposta à requisição pode ser encontrada em outro URI usando o método GET.
// 304 Not Modified: O recurso não foi modificado desde a última requisição, o cliente pode usar a versão cacheada.
// 307 Temporary Redirect: A requisição deve ser repetida usando um novo URI, mas o método HTTP deve ser mantido.
// 308 Permanent Redirect: Similar ao 301, mas o método HTTP deve ser mantido.
// 2xx - Sucesso


// 4xx - Erro do Cliente
// Indica que o cliente (browser, aplicativo, etc.) enviou uma requisição inválida ou com informações incompletas.

// 400 Bad Request: A requisição é mal formada ou incompleta.
// 401 Unauthorized: É necessário autenticar-se para acessar o recurso.
// 403 Forbidden: O cliente não tem permissão para acessar o recurso, mesmo estando autenticado.
// 404 Not Found: O recurso solicitado não foi encontrado.
// 405 Method Not Allowed: O método HTTP utilizado na requisição não é permitido para o recurso.
// 406 Not Acceptable: Nenhum dos formatos de aceitação fornecidos pelo cliente é suportado pelo servidor.
// 409 Conflict: A requisição não pode ser atendida devido a um conflito com o estado atual do recurso.
// 415 Unsupported Media Type: O formato do corpo da requisição não é suportado.
// 422 Unprocessable Entity: O servidor entende o formato do corpo da requisição, mas não consegue processar as informações contidas nele.
// 5xx - Erro do Servidor
// Indica que ocorreu um erro no servidor ao tentar processar a requisição.

// 500 Internal Server Error: Ocorreu um erro inesperado no servidor.
// 501 Not Implemented: A funcionalidade solicitada não é implementada no servidor.
// 502 Bad Gateway: O servidor, atuando como gateway, recebeu uma resposta inválida de um servidor upstream.
// 503 Service Unavailable: O servidor está temporariamente indisponível.
// 504 Gateway Timeout: O servidor, atuando como gateway, não recebeu uma resposta a tempo de um servidor upstream.
// 505 HTTP Version Not Supported: A versão HTTP utilizada na requisição não é suportada pelo servidor.