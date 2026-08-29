package com.example.crud.controller;

import com.example.crud.dto.ProductDtos.ProductRequest;
import com.example.crud.dto.ProductDtos.ProductResponse;
import com.example.crud.service.ProductService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * Endpoints do CRUD de produtos — TODOS exigem um token JWT válido
 * (cabeçalho "Authorization: Bearer <token>"), conforme configurado em SecurityConfig.
 *
 * CRUD = Create, Read, Update, Delete:
 *   POST   /api/produtos        -> Create
 *   GET    /api/produtos        -> Read (lista paginada)
 *   GET    /api/produtos/{id}   -> Read (um produto)
 *   PUT    /api/produtos/{id}   -> Update
 *   DELETE /api/produtos/{id}   -> Delete
 */
@RestController
@RequestMapping("/api/produtos")
@RequiredArgsConstructor
@Tag(name = "Produtos", description = "CRUD de produtos (armazenados no MongoDB Atlas)")
public class ProductController {

    private final ProductService productService;

    @PostMapping
    public ResponseEntity<ProductResponse> criar(
            @Valid @RequestBody ProductRequest request,
            Authentication authentication // o Spring injeta o usuário logado, extraído do token JWT
    ) {
        String emailUsuarioLogado = authentication.getName();
        ProductResponse response = productService.criar(request, emailUsuarioLogado);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<Page<ProductResponse>> listar(Pageable pageable) {
        // Pageable é resolvido automaticamente a partir de query params, ex:
        // GET /api/produtos?page=0&size=10&sort=nome,asc
        return ResponseEntity.ok(productService.listar(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> buscarPorId(@PathVariable String id) {
        return ResponseEntity.ok(productService.buscarPorId(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> atualizar(
            @PathVariable String id,
            @Valid @RequestBody ProductRequest request
    ) {
        return ResponseEntity.ok(productService.atualizar(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        productService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
