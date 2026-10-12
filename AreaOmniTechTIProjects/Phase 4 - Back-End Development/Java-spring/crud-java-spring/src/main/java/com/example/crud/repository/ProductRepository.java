package com.example.crud.repository;

import com.example.crud.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

/**
 * Repository do Spring Data MongoDB para a entidade Product.
 *
 * Assim como o JpaRepository, o MongoRepository já fornece métodos prontos
 * (save, findById, findAll, deleteById...) para falar com o MongoDB Atlas.
 */
public interface ProductRepository extends MongoRepository<Product, String> {

    // Busca paginada por nome (case-insensitive), útil para uma futura tela de busca
    Page<Product> findByNomeContainingIgnoreCase(String nome, Pageable pageable);
}
