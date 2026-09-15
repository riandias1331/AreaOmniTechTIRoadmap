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