@RestController        // Marca classe como controller (retorna JSON automáticamente)
@RequestMapping("/api/todos")  // Prefixo de todas as rotas
public class TodoController {

    @GetMapping              // GET /api/todos
    @GetMapping("/{id}")     // GET /api/todos/{id}
    @PostMapping             // POST /api/todos
    @PutMapping("/{id}")     // PUT /api/todos/{id}
    @DeleteMapping("/{id}")  // DELETE /api/todos/{id}
    @PatchMapping("/{id}")   // PATCH /api/todos/{id}
    
    public ResponseEntity<> method() { ... }
}


REST API

Essa é uma das partes mais importantes.

HTTP
 GET
 POST
 PUT
 PATCH
 DELETE
 Headers
 Body
 Query Parameters
 Path Variables
 Status Codes
Spring MVC
 @RestController
 @RequestMapping
 @GetMapping
 @PostMapping
 @PutMapping
 @PatchMapping
 @DeleteMapping
 @RequestBody
 @PathVariable
 @RequestParam
 @RequestHeader
Projeto

CRUD de usuários

POST   /users
GET    /users
GET    /users/{id}
PUT    /users/{id}
DELETE /users/{id}