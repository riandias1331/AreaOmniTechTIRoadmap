package com.example.crud.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Entidade "Product" — representa um documento na coleção "products" do MongoDB Atlas.
 *
 * Este é o principal recurso do nosso CRUD (Create, Read, Update, Delete).
 * Diferente do JPA (Postgres), aqui não precisamos de um schema rígido: o
 * MongoDB é orientado a documentos (parecido com um JSON gigante salvo no banco).
 */
@Document(collection = "products") // Nome da coleção no MongoDB
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    @Id // Identificador único do documento (equivalente ao "_id" do Mongo)
    private String id;

    @Indexed // Cria um índice no Mongo para buscas mais rápidas por nome
    private String nome;

    private String descricao;

    private BigDecimal preco;

    private Integer quantidadeEmEstoque;

    private LocalDateTime criadoEm;

    private LocalDateTime atualizadoEm;

    // E-mail do usuário (Postgres) que criou o produto — liga os dois bancos
    private String criadoPor;
}
