package com.example.crud;

import com.example.crud.dto.ProductDtos.ProductRequest;
import com.example.crud.dto.ProductDtos.ProductResponse;
import com.example.crud.model.Product;
import com.example.crud.repository.ProductRepository;
import com.example.crud.service.ProductService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

/**
 * Exemplo simples de teste unitário: aqui "simulamos" (mock) o ProductRepository
 * para testar a lógica do ProductService SEM precisar de um MongoDB real rodando.
 */
@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProductService productService;

    @Test
    void deveCriarProdutoComSucesso() {
        // Cenário (arrange)
        ProductRequest request = new ProductRequest("Teclado Mecânico", "RGB, switch azul", new BigDecimal("350.00"), 10);

        Product produtoSalvo = Product.builder()
                .id("64f1a2b3c4d5e6f7a8b9c0d1")
                .nome(request.nome())
                .descricao(request.descricao())
                .preco(request.preco())
                .quantidadeEmEstoque(request.quantidadeEmEstoque())
                .criadoPor("teste@exemplo.com")
                .build();

        when(productRepository.save(any(Product.class))).thenReturn(produtoSalvo);

        // Ação (act)
        ProductResponse resultado = productService.criar(request, "teste@exemplo.com");

        // Verificação (assert)
        assertEquals("Teclado Mecânico", resultado.nome());
        assertEquals(new BigDecimal("350.00"), resultado.preco());
        assertEquals("teste@exemplo.com", resultado.criadoPor());
    }
}
