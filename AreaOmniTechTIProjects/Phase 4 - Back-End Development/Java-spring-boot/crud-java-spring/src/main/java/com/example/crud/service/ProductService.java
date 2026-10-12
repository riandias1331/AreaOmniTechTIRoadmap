package com.example.crud.service;

import com.example.crud.dto.ProductDtos.ProductRequest;
import com.example.crud.dto.ProductDtos.ProductResponse;
import com.example.crud.exception.ResourceNotFoundException;
import com.example.crud.model.Product;
import com.example.crud.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

/**
 * Camada de serviço (regras de negócio) do CRUD de produtos.
 *
 * Por que separar Controller de Service?
 * - Controller: só cuida de "porta de entrada" HTTP (recebe request, devolve response);
 * - Service: concentra a lógica de negócio, podendo ser reaproveitada e testada
 *   isoladamente, sem depender de HTTP.
 */
@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    /** CREATE - cria um novo produto no MongoDB Atlas. */
    public ProductResponse criar(ProductRequest request, String emailUsuarioLogado) {
        LocalDateTime agora = LocalDateTime.now();

        Product produto = Product.builder()
                .nome(request.nome())
                .descricao(request.descricao())
                .preco(request.preco())
                .quantidadeEmEstoque(request.quantidadeEmEstoque())
                .criadoPor(emailUsuarioLogado)
                .criadoEm(agora)
                .atualizadoEm(agora)
                .build();

        Product salvo = productRepository.save(produto);
        return paraResponse(salvo);
    }

    /** READ - lista produtos de forma paginada. */
    public Page<ProductResponse> listar(Pageable pageable) {
        return productRepository.findAll(pageable).map(this::paraResponse);
    }

    /** READ - busca um único produto pelo id, lançando 404 se não existir. */
    public ProductResponse buscarPorId(String id) {
        Product produto = buscarEntidadePorId(id);
        return paraResponse(produto);
    }

    /** UPDATE - atualiza um produto existente. */
    public ProductResponse atualizar(String id, ProductRequest request) {
        Product produto = buscarEntidadePorId(id);

        produto.setNome(request.nome());
        produto.setDescricao(request.descricao());
        produto.setPreco(request.preco());
        produto.setQuantidadeEmEstoque(request.quantidadeEmEstoque());
        produto.setAtualizadoEm(LocalDateTime.now());

        Product atualizado = productRepository.save(produto);
        return paraResponse(atualizado);
    }

    /** DELETE - remove um produto pelo id. */
    public void deletar(String id) {
        Product produto = buscarEntidadePorId(id);
        productRepository.delete(produto);
    }

    // ===== Métodos auxiliares privados =====

    private Product buscarEntidadePorId(String id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado com id: " + id));
    }

    /** Converte a entidade (Mongo) no DTO exposto pela API. */
    private ProductResponse paraResponse(Product p) {
        return new ProductResponse(
                p.getId(),
                p.getNome(),
                p.getDescricao(),
                p.getPreco(),
                p.getQuantidadeEmEstoque(),
                p.getCriadoPor(),
                p.getCriadoEm(),
                p.getAtualizadoEm()
        );
    }
}
